#!/usr/bin/env python3
"""Extract technical specs from ALL PDFs (Kärcher, Viper, Nilfisk) using text + table extraction."""

import pdfplumber
import json
import os
import re
import sys

DATA_DIRS = {
    'karcher': '/tmp/aktem-tech-data/karcher/Karcher',
    'viper': '/tmp/aktem-tech-data/viper/VİPER',
    'nilfisk': '/tmp/aktem-tech-data/nilfisk/Nilfisk',
}

# Mapping PDF filenames → DB product slugs
PDF_TO_SLUG = {
    # Karcher
    'sc 2 easyfix.pdf': 'karcher-sc-2-easyfix',
    'sc 2 deluxe.pdf': 'karcher-sc-2-deluxe',
    'sc 3 easyfix.pdf': 'karcher-sc-3-easyfix',
    'sc 4 easyfix.pdf': 'karcher-sc-4-easyfix',
    'sc 5 iron.pdf': 'karcher-sc-5-easyfix-i-ron-plug',
    'bd 110 r classic bp + bp + d75.pdf': 'karcher-b-110-r-classic',
    'bd35-15.pdf': 'karcher-bd-35-15-c',
    'bds 43-150.pdf': 'karcher-bds-43-150-c',
    'hd9-20.pdf': 'karcher-hd-9-20-classic',
    'hd 9-20-4m.pdf': 'karcher-hd-9-20-classic',
    'hds 8-18-4c.pdf': 'karcher-hds-8-18-4-c',
    'wd 3 s v-17-4-20.pdf': 'karcher-kwd-3-s-v-17-4-20-anniversary',
    'nt70-2.pdf': 'karcher-nt-70-2-me-classic',
    'puzzi2-1.pdf': 'karcher-puzzi-2-1-bp-pack',
    'puzzi 4-20.pdf': 'karcher-puzzi-4-20',
    'puzzi 4-30.pdf': 'karcher-puzzi-4-30-classic',
    'puzzi 8-1.pdf': 'karcher-puzzi-8-1',
    'se 5.pdf': 'karcher-se-5',
    't7-1.pdf': 'karcher-t-7-1-classic',
    't-11-1.pdf': 'karcher-t-11-1-classic',
    'vcc 6.pdf': 'karcher-vcc-6-cyclonex-dualcontrol-bw',
    'bd 50-50.pdf': 'karcher-b-110-r-classic',  # no matching product, skip
    'bd30-4.pdf': 'karcher-bd-35-15-c',  # related
    'b90r.pdf': 'karcher-b-110-r-classic',  # related
    'k3 classic.pdf': 'karcher-k-5-classic',  # related model

    # Viper → DB product slugs (clean + wp-)
    'as 380.pdf': 'viper-as380b',
    'as 4325b - 4335c.pdf': 'viper-as4325b',
    'as 530r.pdf': 'viper-as530r',
    'as 1050r.pdf': 'viper-as1050r',
    'as 850r.pdf': 'viper-as850r',
    'as 5160.pdf': 'viper-as5160',
    '5160t.pdf': 'viper-as5160t',
    'as 430c - 510b.pdf': 'viper-as510b',
    'wolf 130.pdf': 'viper-wolf130',
    'car 275.pdf': 'viper-car275',
    'cex 410.pdf': 'viper-cex410',
    'ls 160.pdf': 'viper-ls160-ctr',
    'lsu 375.pdf': 'viper-lsu375',
    'dsu15.pdf': 'viper-dsu15',
    'ros 1300.pdf': 'viper-ros1300',
    'ps 480.pdf': 'viper-ps480',
    'manual ps480.pdf': 'viper-ps480',
    'vp 300.pdf': 'viper-vp300',
    'multi-ii-30-t.pdf': 'viper-multi-ii-30-t',

    # Nilfisk → DB product slugs
    'sc 430b.pdf': 'nilfisk-sc430',
    'sc 430 teknik bilgi.pdf': 'nilfisk-sc430',
    'nİlfİsk sc430b.pdf': 'nilfisk-sc430',
    'sc 530b.pdf': 'nilfisk-sc530',
    'sc 530 teknik bilgi.pdf': 'nilfisk-sc530',
    'nİlfİsk sc 530b.pdf': 'nilfisk-sc530',
    'hotltm_sc530.pdf': 'nilfisk-sc530',
    'sc401.pdf': 'nilfisk-sc401',
    'sc500.pdf': 'nilfisk-sc500',
    'sc500 broşür.pdf': 'nilfisk-sc500',
    'sc250.pdf': 'nilfisk-sc250',
    'hoccf_sc6000 (1).pdf': 'nilfisk-sc6000',
    'nilfisk mc 2c - 150.pdf': 'nilfisk-mc-2c-150-650',
    'hocpem_mc-5m-pa-fa.pdf': 'nilfisk-mc-5m-200-1050-fa',
    'mc4m.pdf': 'nilfisk-mc-5m-200-1050-fa',
    'hthjos_mh-3c.pdf': 'nilfisk-mh-3c',
    'mh-3c.pdf': 'nilfisk-mh-3c',
    'mh5m.pdf': 'nilfisk-mh-5m',
    'mh-5m.pdf': 'nilfisk-mh-5m',
    'hoohcf_nilfisk-buddy-ii-18.pdf': 'nilfisk-buddy-ii',
    'aero2101.pdf': 'nilfisk-aero21',
    'excellent-160.pdf': 'nilfisk-excellent-160-10-eu',
    'nilfisk 150 bar.pdf': 'nilfisk-core-150-10-powercontrol',
    'nilfisk 200 bar.pdf': 'nilfisk-premium-200-15-eu',
    's1 pet care plus.pdf': 'nilfisk-s1-pet-care-plus',
    'holppd_vp300-hepa.pdf': 'nilfisk-vp300',
    'honjnb_t40.pdf': 'nilfisk-t40',
    'fm400l.pdf': 'nilfisk-fm400l',
    'so4500.pdf': 'nilfisk-so4500',
}


def extract_all_text(pdf_path):
    """Extract all text and table data from PDF."""
    try:
        pdf = pdfplumber.open(pdf_path)
        all_text = []
        all_table_text = []

        for page in pdf.pages:
            text = page.extract_text()
            if text:
                all_text.append(text)

            tables = page.extract_tables()
            for table in tables:
                for row in table:
                    if row:
                        # Filter None values, join with separators
                        cells = [c.strip() for c in row if c and c.strip()]
                        if cells:
                            all_table_text.append(' | '.join(cells))

        pdf.close()
        return '\n'.join(all_text), '\n'.join(all_table_text)
    except Exception as e:
        print(f"  ⚠ Error: {os.path.basename(pdf_path)}: {e}", file=sys.stderr)
        return '', ''


def parse_specs_from_text(text):
    """Parse spec key-value pairs from text blocks."""
    specs = {}

    # Patterns for standard spec lines: Key Unit Value
    patterns = [
        (r'(?:[\*•]\s*)?Çalışma basıncı\s+(?:Bar\s+)?([\d\s\–\-\.\,]+)\s*(?:Bar)?', 'Çalışma Basıncı (Bar)'),
        (r'(?:[\*•]\s*)?Maksimum (?:basınç|buhar basıncı)\s+(?:Bar\s+)?(?:max\.?\s*)?([\d\s\–\-\.\,]+)\s*(?:Bar)?', 'Maksimum Basınç (Bar)'),
        (r'(?:[\*•]\s*)?Su debisi\s+(?:l/sa\s+)?([\d\s\–\-\.\,]+)\s*l/sa', 'Su Debisi (L/sa)'),
        (r'(?:[\*•]\s*)?Su debisi\s+\(L/DAK\.\)\s+([\d\s\–\-\.\,]+)', 'Su Debisi (L/dk)'),
        (r'(?:[\*•]\s*)?Hava debisi\s+(?:l/s\s+)?([\d\s\–\-\.\,]+)\s*l/s', 'Hava Debisi (L/s)'),
        (r'(?:[\*•]\s*)?Vakum gücü\s+mbar\s*/\s*kPa\s+([\d\s\–\-\.\,\/]+)', 'Vakum Gücü (mbar/kPa)'),
        (r'(?:[\*•]\s*)?Vakum\s+mbar\s*/\s*kPa\s+([\d\s\–\-\.\,\/]+)', 'Vakum (mbar/kPa)'),
        (r'(?:[\*•]\s*)?Vakum\s+\(MMH2O\)\s+([\d\s\–\-\.\,]+)', 'Vakum (mmH2O)'),
        (r'(?:[\*•]\s*)?Maksimum vakum\s+\(KPA\)\s+([\d\s\–\-\.\,]+)', 'Maksimum Vakum (kPa)'),
        (r'(?:[\*•]\s*)?Motor gücü\s+\(kW\)\s+(?:kW\s+)?([\d\s\–\-\.\,]+)', 'Motor Gücü (kW)'),
        (r'(?:[\*•]\s*)?Motor [Gg]ücü\s+(?:V\s+)?([\d\s\–\-\.\,～]+)\s*(?:V)?', 'Voltaj (V)'),
        (r'(?:[\*•]\s*)?Motor gücü\s+\(W\)\s+([\d\s\–\-\.\,]+)', 'Motor Gücü (W)'),
        (r'(?:[\*•]\s*)?Vacuum motor power\s+([\d]+)W', 'Vakum Motoru (W)'),
        (r'(?:[\*•]\s*)?Brush motor power\s+([\d]+)W', 'Fırça Motoru (W)'),
        (r'(?:[\*•]\s*)?(?:Vakum motoru gücü|Vakum motoru)\s+\(W\)\s+([\d\s\–\-\.\,]+)', 'Vakum Motoru (W)'),
        (r'(?:[\*•]\s*)?F[iı]rça motoru\s+\(W\)\s+([\d\s\–\-\.\,]+)', 'Fırça Motoru (W)'),
        (r'(?:[\*•]\s*)?Traksiyon motoru gücü\s+\(W\)\s+([\d\s\–\-\.\,]+)', 'Traksiyon Motoru (W)'),
        (r'(?:[\*•]\s*)?Isı çıkışı\s+(?:W\s+)?([\d\s\–\-\.\,]+)\s*W', 'Isı Çıkışı (W)'),
        (r'(?:[\*•]\s*)?Türbin kapasitesi\s+(?:W\s+)?([\d\s\–\-\.\,]+)\s*W', 'Türbin (W)'),
        (r'(?:[\*•]\s*)?Pompa gücü\s+(?:W\s+)?([\d\s\–\-\.\,]+)\s*W', 'Pompa Gücü (W)'),
        (r'(?:[\*•]\s*)?Nominal power\s+W\s+([\d\s\–\-\.\,]+)', 'Nominal Güç (W)'),
        (r'(?:[\*•]\s*)?(?:Temiz/kirli su tank|Temiz su/kirli su haznesi|Temiz kirli su tank) kapasitesi\s+([\d\s\–\-\.\,\/L]+)', 'Tank Kapasitesi'),
        (r'(?:[\*•]\s*)?Tank kapasitesi\s+(?:l\s+)?([\d\s\–\-\.\,\/]+)', 'Tank Kapasitesi (L)'),
        (r'(?:[\*•]\s*)?Kazan kapasitesi\s+(?:l\s+)?([\d\s\–\-\.\,]+)', 'Kazan Kapasitesi (L)'),
        (r'(?:[\*•]\s*)?(?:Aksesuarsız ağırlık|Net ağırlık|Ağırlık|Machine weight)\s+(?:kg\s+)?([\d\s\–\-\.\,]+)\s*kg', 'Ağırlık (kg)'),
        (r'(?:[\*•]\s*)?Ağırlık\s+\(aksesuarlarla birlikte\)\s+kg\s+([\d\s\–\-\.\,]+)', 'Ağırlık (kg)'),
        (r'(?:[\*•]\s*)?(?:Ambalajlı ağırlık|Yükleme ağırlığı|Brüt araç ağırlığı)\s+(?:\(?KG\)?\s+)?(?:kg\s+)?([\d\s\–\-\.\,]+)', 'Brüt Ağırlık (kg)'),
        (r'(?:[\*•]\s*)?(?:Boyutlar|Ebatlar|Dimensions)\s+(?:\(U\s*[×xX]\s*G\s*[×xX]\s*Y\)\s+)?(?:mm\s+)?([\d\s\–\-\.\,×xX]+)\s*(?:mm|cm)?', 'Boyutlar (mm)'),
        (r'(?:[\*•]\s*)?Ses (?:basınç\s*)?seviyesi\s+(?:dB\(A\)\s+)?([\d\s\–\-\.\,]+)\s*dB', 'Ses Seviyesi (dB)'),
        (r'(?:[\*•]\s*)?Kablo uzunluğu\s+(?:m\s+)?([\d\s\–\-\.\,]+)\s*m', 'Kablo Uzunluğu (m)'),
        (r'(?:[\*•]\s*)?Power cable\s+(?:ft\.\s*)?\(m\)\s+([\d\s\–\-\.\,]+)', 'Kablo Uzunluğu (m)'),
        (r'(?:[\*•]\s*)?Isınma süresi\s+(?:dk\s+)?([\d\s\–\-\.\,]+)\s*dk', 'Isınma Süresi (dk)'),
        (r'(?:[\*•]\s*)?Frekans\s+(?:Hz\s+)?([\d\s\–\-\.\,]+)\s*Hz', 'Frekans (Hz)'),
        (r'(?:[\*•]\s*)?Volt/frekans\s+\(V/HZ\)\s+([\d\s\–\-\.\,VHz/]+)', 'Voltaj/Frekans'),
        (r'(?:[\*•]\s*)?Maksimum saha performansı\s+(?:m²/sa\s+)?([\d\s\–\-\.\,]+)\s*m²/sa', 'Saha Performansı (m²/sa)'),
        (r'(?:[\*•]\s*)?Max\.? productivity\s+([\d]+)\s*m2/h', 'Verimlilik (m²/sa)'),
        (r'(?:[\*•]\s*)?Püskürtme düzeyi\s+(?:l/dk\s+)?([\d\s\–\-\.\,]+)\s*l/dk', 'Püskürtme Düzeyi (L/dk)'),
        (r'(?:[\*•]\s*)?Püskürtme basıncı\s+(?:Bar\s+)?([\d\s\–\-\.\,]+)\s*Bar', 'Püskürtme Basıncı (Bar)'),
        (r'(?:[\*•]\s*)?Faz sayısı\s+(?:Fh\s+)?([\d\s\–\-\.\,]+)', 'Faz Sayısı'),
        (r'(?:[\*•]\s*)?(?:Fırça/ped çapı|Pad/Brush Size|Working width|Fırça çapı)\s+(?:\(MM\)\s+)?([\d\s\–\-\.\,]+)\s*(?:mm|/)?', 'Fırça Çapı (mm)'),
        (r'(?:[\*•]\s*)?Silici lastik genişliği\s+\(MM\)\s+([\d\s\–\-\.\,]+)', 'Silici Lastik (mm)'),
        (r'(?:[\*•]\s*)?Fırça basıncı\s+\(KG\)\s+([\d\s\–\-\.\,]+)', 'Fırça Basıncı (kg)'),
        (r'(?:[\*•]\s*)?Fırça hızı\s+\(RPM\)\s+([\d\s\–\-\.\,\(\)A-Za-z\s]+)', 'Fırça Hızı (RPM)'),
        (r'(?:[\*•]\s*)?Maksimum t[iı]rmanma eğimi\s+\(%\)\s+([\d\s\–\-\.\,]+)', 'Tırmanma Eğimi (%)'),
        (r'(?:[\*•]\s*)?Çalışma hızı\s+\(KM/SAAT\)\s+([\d\s\–\-\.\,A-Za-z/]+)', 'Çalışma Hızı'),
        (r'(?:[\*•]\s*)?Akü voltajı\s+\(V\)\s+([\d\s\–\-\.\,]+)', 'Akü Voltajı (V)'),
        (r'(?:[\*•]\s*)?Solution flow\s+([\d\s\–\-\.\,/L]+)', 'Su Debisi'),
        (r'(?:[\*•]\s*)?Cleaning path\s+([\d\s\–\-\.\,cm]+)', 'Temizlik Genişliği (cm)'),
        (r'(?:[\*•]\s*)?(?:Giriş suyu sıcaklığı|Giriş sıcaklığı)\s+(?:°C\s+)?([\d\s\–\-\.\,]+)\s*°?C?', 'Giriş Sıcaklığı (°C)'),
        (r'(?:[\*•]\s*)?Nozül ölçüsü\s+\(mm\)\s+([\d\s\–\-\.\,]+)', 'Nozül (mm)'),
        (r'(?:[\*•]\s*)?Voltage\s+V\s+([\d\s\–\-\.\,]+)', 'Voltaj (V)'),
        (r'(?:[\*•]\s*)?Air flow\s+l/s\s+([\d\s\–\-\.\,]+)', 'Hava Debisi (L/s)'),
        (r'ÜRÜN KODU\s+([\d]+)', 'Ürün Kodu'),
        (r'EAN Kodu\s+([\d]+)', 'EAN Kodu'),
        (r'Sipariş No\.\s+([\d\.\-]+)', 'Sipariş No'),
        (r'Order no\.\s+([\d\.\-]+)', 'Sipariş No'),
        (r'Solution pump pressure psi \(bar\)\s+([\d\s\–\-\.\,PSIbar\(\)A-Za-z]+)', 'Pompa Basıncı'),
        (r'Amp draw\s+([\d\s\–\-\.\,A-Za-z]+)', 'Akım (A)'),
    ]

    for pattern, key_name in patterns:
        matches = re.findall(pattern, text, re.IGNORECASE | re.MULTILINE)
        if matches:
            val = matches[0].strip().rstrip('.').rstrip(',')
            # Clean up trailing junk
            val = re.sub(r'\s{2,}.*$', '', val)  # Remove after double space
            if val and len(val) < 80:
                specs[key_name] = val

    return specs


def parse_specs_from_table(table_text):
    """Parse spec key-value pairs from table rows."""
    specs = {}
    lines = table_text.split('\n')

    for line in lines:
        line = line.strip()
        if not line:
            continue

        # Pattern: "SpecName Unit Value" or "SpecName Value"
        # Or: "SpecName (Unit) Value"
        m = re.match(r'^(.+?)\s+\(?(?:[A-Za-z%/²³]+)\)?\s+([\d\s\–\-\.\,\/A-Za-z]+\s*(?:mm|cm|kg|W|V|Hz|L|RPM|bar|ft|in|gall|m2|m²|hp)?)$', line)
        if m:
            key = m.group(1).strip()
            val = m.group(2).strip()
            # Filter out non-spec rows
            if any(w in key.lower() for w in ['ürün kodu', 'model', 'aksesuar', 'standard', 'dahi̇li̇', 'minimum']):
                continue
            if len(key) < 3 or len(val) > 60:
                continue
            key_clean = key.strip().rstrip(':').strip()
            specs[key_clean] = val

    return specs


def find_pdf_files(data_dir):
    pdfs = []
    for root, _, files in os.walk(data_dir):
        for f in files:
            if f.lower().endswith('.pdf'):
                pdfs.append(os.path.join(root, f))
    return pdfs


def main():
    results = {}

    for brand, data_dir in DATA_DIRS.items():
        print(f"\n📁 {brand.upper()}...")
        pdfs = find_pdf_files(data_dir)

        matched = 0
        for pdf_path in pdfs:
            filename = os.path.basename(pdf_path).lower()

            if any(x in filename for x in ['brosuer', 'katalog', 'broşür', 'broschur', '_pi_', 'customer-logo']):
                continue

            slug = PDF_TO_SLUG.get(filename)

            if slug:
                text, table_text = extract_all_text(pdf_path)
                combined = text + '\n' + table_text

                if combined.strip():
                    # Get specs from both text and table
                    specs_text = parse_specs_from_text(combined)
                    specs_table = parse_specs_from_table(table_text)
                    specs = {**specs_table, **specs_text}  # text overrides table

                    # Clean up keys
                    clean_specs = {}
                    for k, v in specs.items():
                        k = re.sub(r'\s+', ' ', k).strip()
                        if len(k) > 3 and len(v) <= 80:
                            clean_specs[k] = v

                    if clean_specs:
                        if slug not in results:
                            results[slug] = clean_specs
                        else:
                            results[slug].update(clean_specs)
                        matched += 1

        print(f"  Matched: {matched}")

    # Write output
    output_path = '/Users/esen/Yazılım/aktemmakine/scripts/output/specs_extracted.json'
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    total = len(results)
    total_specs = sum(len(v) for v in results.values())
    print(f"\n✅ Done! {total} products, {total_specs} total specs → {output_path}")


if __name__ == '__main__':
    main()

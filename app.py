
import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path
import base64
import re

st.set_page_config(
    page_title="My Interactive CV",
    layout="wide"
)

folder = Path(__file__).parent

# Membaca HTML
html_file = folder / "index.html"

with open(html_file, "r", encoding="utf-8") as file:
    html_code = file.read()

# Membaca CSS dan memasukkannya langsung ke HTML
css_file = folder / "style.css"

if css_file.exists():
    with open(css_file, "r", encoding="utf-8") as file:
        css_code = file.read()

    # Menghapus pemanggilan CSS eksternal
    html_code = re.sub(
        r'<link[^>]*href=["\']style\.css["\'][^>]*>',
        '',
        html_code,
        flags=re.IGNORECASE
    )

    # Memasukkan CSS ke dalam HTML
    html_code = html_code.replace(
        "</head>",
        f"<style>{css_code}</style>\n</head>"
    )
else:
    st.error("File style.css tidak ditemukan!")

# Mengubah gambar menjadi Base64
gambar = {
    "firda.jpeg": "image/jpeg",
    "background.JPEG": "image/jpeg"
}

for nama, tipe in gambar.items():
    path = folder / nama

    if path.exists():
        with open(path, "rb") as img:
            encoded = base64.b64encode(
                img.read()
            ).decode()

        html_code = html_code.replace(
            nama,
            f"data:{tipe};base64,{encoded}"
        )
    else:
        st.warning(f"Gambar {nama} tidak ditemukan!")

# Menampilkan website
components.html(
    html_code,
    height=1800,
    scrolling=True
)


import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path
import base64

st.set_page_config(
    page_title="My Interactive CV",
    layout="wide"
)

folder = Path(__file__).parent

# Membaca HTML
html_file = folder / "index.html"

with open(html_file, "r", encoding="utf-8") as file:
    html_code = file.read()

# Mengubah gambar menjadi Base64
gambar = {
    "firda.jpeg": "image/jpeg",
    "background.JPEG": "image/jpeg"
}

for nama, tipe in gambar.items():
    path = folder / nama

    if path.exists():
        with open(path, "rb") as img:
            encoded = base64.b64encode(img.read()).decode()

        html_code = html_code.replace(
            nama,
            f"data:{tipe};base64,{encoded}"
        )

components.html(
    html_code,
    height=1800,
    scrolling=True
)


import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="My Interactive CV",
    layout="wide"
)

with open("streamlit_index.html", "r", encoding="utf-8") as file:
    html_code = file.read()

components.html(
    html_code,
    height=1200,
    scrolling=True
)

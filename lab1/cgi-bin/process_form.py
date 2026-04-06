#!/usr/bin/env python3

import cgi
import csv
import html
import os
from datetime import datetime


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
CSV_PATH = os.path.join(DATA_DIR, "submissions.csv")


def print_html_response(title, body_html, status_code=200):
  status_text = "OK" if status_code == 200 else "Bad Request"
  print(f"Status: {status_code} {status_text}")
  print("Content-Type: text/html; charset=utf-8")
  print()
  print("<!doctype html>")
  print("<html lang='ro'>")
  print("<head>")
  print("  <meta charset='UTF-8'>")
  print("  <meta name='viewport' content='width=device-width, initial-scale=1.0'>")
  print(f"  <title>{html.escape(title)}</title>")
  print("  <style>")
  print("    body { font-family: Arial, sans-serif; background: #f4f7fb; margin: 0; color: #1b2430; }")
  print("    .wrap { max-width: 860px; margin: 24px auto; background: #fff; border: 1px solid #dbe3ef; padding: 22px; }")
  print("    h1 { color: #1f4f89; margin-top: 0; }")
  print("    .ok { background: #e8f7ec; border-left: 4px solid #2d8a43; padding: 12px; }")
  print("    .err { background: #ffe8e8; border-left: 4px solid #c41e3a; padding: 12px; }")
  print("    .box { background: #f8fbff; border: 1px solid #dbe3ef; padding: 12px; margin-top: 12px; }")
  print("    a { color: #17467a; font-weight: bold; }")
  print("  </style>")
  print("</head>")
  print("<body>")
  print("  <div class='wrap'>")
  print(f"    <h1>{html.escape(title)}</h1>")
  print(body_html)
  print("    <p><a href='../lab3-formular.html'>Inapoi la formular</a></p>")
  print("  </div>")
  print("</body>")
  print("</html>")


def get_value(form, field_name):
  return form.getfirst(field_name, "").strip()


def is_valid_email(email):
  if "@" not in email:
    return False
  local, _, domain = email.partition("@")
  return bool(local and domain and "." in domain)


def validate_data(student_name, email, analysis_type, input_text):
  allowed_types = {"sentiment", "tokenizare", "entitati"}

  if len(student_name) < 3 or len(student_name) > 100:
    return "Numele trebuie sa aiba intre 3 si 100 de caractere."

  if not is_valid_email(email) or len(email) > 120:
    return "Adresa de email nu este valida."

  if analysis_type not in allowed_types:
    return "Tipul de analiza selectat este invalid."

  if len(input_text) < 10 or len(input_text) > 5000:
    return "Textul trebuie sa aiba intre 10 si 5000 de caractere."

  return None


def ensure_csv_exists():
  os.makedirs(DATA_DIR, exist_ok=True)
  if not os.path.exists(CSV_PATH):
    with open(CSV_PATH, "w", encoding="utf-8", newline="") as csv_file:
      writer = csv.writer(csv_file)
      writer.writerow(["timestamp", "student_name", "email", "analysis_type", "input_text"])


def append_submission(timestamp, student_name, email, analysis_type, input_text):
  with open(CSV_PATH, "a", encoding="utf-8", newline="") as csv_file:
    writer = csv.writer(csv_file)
    writer.writerow([timestamp, student_name, email, analysis_type, input_text])


def main():
  request_method = os.environ.get("REQUEST_METHOD", "GET").upper()
  if request_method != "POST":
    body_html = (
      "<div class='err'><strong>Metoda invalida:</strong> folositi formularul si trimiteti date prin POST.</div>"
    )
    print_html_response("Cerere invalida", body_html, status_code=400)
    return

  form = cgi.FieldStorage()

  student_name = get_value(form, "student_name")
  email = get_value(form, "email")
  analysis_type = get_value(form, "analysis_type")
  input_text = get_value(form, "input_text")

  error = validate_data(student_name, email, analysis_type, input_text)
  if error:
    body_html = (
      "<div class='err'><strong>Eroare validare:</strong> "
      + html.escape(error)
      + "</div>"
    )
    print_html_response("Date invalide", body_html, status_code=400)
    return

  timestamp = datetime.now().isoformat(timespec="seconds")
  ensure_csv_exists()
  append_submission(timestamp, student_name, email, analysis_type, input_text)

  body_html = (
    "<div class='ok'><strong>Date primite cu succes.</strong> Inregistrarea a fost salvata in fisier.</div>"
    "<div class='box'>"
    f"<p><strong>Data/Ora:</strong> {html.escape(timestamp)}</p>"
    f"<p><strong>Student:</strong> {html.escape(student_name)}</p>"
    f"<p><strong>Email:</strong> {html.escape(email)}</p>"
    f"<p><strong>Tip analiza:</strong> {html.escape(analysis_type)}</p>"
    f"<p><strong>Text introdus:</strong><br>{html.escape(input_text).replace(chr(10), '<br>')}</p>"
    "</div>"
  )
  print_html_response("Confirmare trimitere formular", body_html)


if __name__ == "__main__":
  main()

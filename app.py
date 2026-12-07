"""AI agents site for Felipe Paniagua, built with Flask.

Standalone showcase for the three AI agents built from a decade as an
owner's rep: change order review, daily safety inspection, and pay
requisition review. The home page is the agents hub, with the pain,
the diagram, and a sample result for each agent, plus a link to run
each one live. No photos, no contact form, no personal bio.

Run locally:
    pip install -r requirements.txt
    python app.py
Then open http://127.0.0.1:5000 in your browser.

Deploy free: Render — point it at this repo with the start command
`gunicorn app:app`.
"""

from flask import Flask, render_template

app = Flask(__name__)

# Felipe's personal website, linked back from the hub hero and footer.
PERSONAL_SITE_URL = "https://felipe-paniagua-website.onrender.com"


@app.route("/")
def home():
    return render_template("index.jinja", personal_site_url=PERSONAL_SITE_URL)


if __name__ == "__main__":
    app.run(debug=True)

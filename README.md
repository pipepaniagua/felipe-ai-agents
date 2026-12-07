# Felipe Paniagua — AI Agents Site (Python / Flask)

Standalone website for the three AI agents Felipe built from a decade
as an owner's rep on commercial construction work. Each agent runs the
same checks he used to do by hand, with a person approving every
decision that moves money.

1. **Agent 1: Change orders and variations** — validity, master
   agreement, benchmark pricing, compliance, approval routing. Live at
   https://change-order-review.onrender.com
2. **Agent 2: Daily safety inspections from site photos** — every photo
   reviewed against the safety rules, flags confirmed by the safety
   manager. Live at https://safety-inspection-22cb.onrender.com
3. **Agent 3: Pay requisition review** — percentage complete from site
   photos against the drawings and schedule of values, certified vs
   requested. Live at https://pay-requisition.onrender.com

The home page is the hub: the pain, the diagram with human gates, the
step-by-step walkthrough, and a sample result for each agent. No
photos, no contact form, no personal bio. The personal website links
here, and this site links back to it.

## Run it locally

```bash
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000

## Deploy it free

- **Render** — new Web Service, point it at this repo, start command:
  `gunicorn app:app`

## Structure

- `app.py` — the Flask app (one route, serves the hub)
- `templates/index.jinja` — the hub page content
- `static/style.css` — navy/teal styling, including the diagram styles
- `static/site.js` — scroll reveals and agent hover previews

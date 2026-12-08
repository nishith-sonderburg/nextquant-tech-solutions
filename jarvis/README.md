# JARVIS Operations

Open **Open JARVIS.cmd** on Windows with Python 3 and Tk installed. The public website has a separate guided assistant. This desktop app reads only notes you select and pipeline records you enter.

**Pipeline** stores opportunities, INR estimates, follow-up dates and next actions. Select a row to update it. Closed opportunities leave the open pipeline.

**Draft studio** imports UTF-8 text, Markdown or CSV notes. Research organization retrieves a public GitHub organization profile by handle and adds the source URL. Select outreach, proposal, status, meeting or content work. Prepare outline uses a template. Draft with local AI uses Qwen through Ollama on the laptop. Review and export text or an unsent email file.

**Local model setup** uses Setup local model.cmd to install Ollama for the current Windows user and download qwen2.5:1.5b. It needs internet during installation. Draft generation uses the loopback API. Read the output and review financial figures or commitments.

**Invoice draft** calculates item subtotals from quantities and INR unit prices and exports a review copy. Confirm taxes and payment terms before issuance.

**Morning brief** summarizes open opportunity values and due follow-ups. Run Schedule morning brief.ps1 once to register a 9 AM local-time task, or open Morning brief for an on-demand summary. Remove the named task in Windows Task Scheduler to stop it.

**Storage** lives in %LOCALAPPDATA%\NexaQuant\Jarvis. The SQLite database contains pipeline records and a timestamped action history. Dated summaries live in Briefs. Unexported text in the draft editor is session-only. The desktop scripts can be run independently of the website.

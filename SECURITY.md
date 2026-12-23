# Security policy and release checklist

Before a public release:

- Keep Supabase Row Level Security enabled on every user-data table.
- Verify with two test accounts that neither can read, update, or delete the other's rows.
- Never expose a service-role key, database password, or SMTP credential in frontend files, Git history, issues, or screenshots.
- Configure email confirmation, password reset, allowed redirect URLs, and account deletion.
- Use HTTPS and keep dependencies current.
- Minimize sensitive child/family data and publish a clear privacy notice and retention/deletion process.
- Review applicable child privacy, health privacy, and education requirements with qualified counsel before offering the app publicly.

To report a security issue, do not post secrets or personal data in a public issue. Contact the repository owner privately.

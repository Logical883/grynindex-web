# CRM integration

For the developer of the Gryn Index CRM. The website side is built and was tested against a local stand-in for the CRM. It stays off until an address is entered.

## How it works

1. The visitor's browser posts the form to `https://grynindexedu.com/api/enquiry.php`. It never contacts the CRM and holds no credentials.
2. The server checks the fields, creates a reference, emails the right team and keeps a backup copy outside `public_html`.
3. The server then posts the submission to the CRM.
4. If the CRM does not answer with a 2xx status within 8 seconds, the submission waits in `enquiries/crm-outbox/` and `crm-retry.php` sends it again later.

The visitor sees a confirmation if either the email or the CRM accepted the submission. If both fail, the visitor is asked to try again. In that case a copy stays in the backup file, but it is not queued for the CRM.

## Request

```
POST <crm url>
Content-Type: application/json
Authorization: Bearer <token>
Idempotency-Key: GI-S-20261207-8K94XZ
```

```json
{
  "reference": "GI-S-20261207-8K94XZ",
  "type": "student",
  "submittedAt": "2026-12-07T09:30:00+00:00",
  "privacyAccepted": true,
  "source": { "sourcePage": "/contact", "sourceLanding": "/", "sourceName": "instagram" },
  "fields": { "fullName": "...", "email": "...", "destination": "Canada" }
}
```

- `submittedAt` is in UTC.
- All values in `fields` are text, including the budget amounts. Optional fields left empty are sent as `""`.
- `source` holds only the details that are known: `sourcePage`, `sourceLanding`, `sourceReferrer`, `sourceName`, `sourceMedium` and `sourceCampaign`. The last three come from `utm_source`, `utm_medium` and `utm_campaign`.
- **Treat a repeated `Idempotency-Key` as the same submission** and answer 2xx. A retry can follow a request that did arrive but was answered too slowly.

## Types

| `type` | Reference | Website activity |
| --- | --- | --- |
| `student` | `GI-S-` | Student enquiry and consultation request (`method` is the preferred consultation method) |
| `institution` | `GI-I-` | Institutional enquiry |
| `general` | `GI-G-` | General enquiry |
| `agent` | `GI-A-` | Prospective recruitment agent |
| `readiness` | `GI-R-` | Readiness questionnaire: answers and the result shown |
| `budget` | `GI-B-` | Budget planner: amounts, totals and currency |
| `event` | `GI-E-` | Event registration: participant and event |

The field names, labels and required fields for each type are in `form_definitions()` in `server/lib.php`.

## Switching it on

1. Agree the address, token and field mapping with the CRM developer. If the CRM needs another format or sign-in method, change `send_to_crm()` in `server/lib.php`.
2. In cPanel File Manager, open `public_html/api/config.php` and add the block below. Type the token there only, never in the repository. The address must start with `https://`.

   ```php
   'crm' => [
       'url'   => 'https://...',
       'token' => '...',
   ],
   ```

3. In cPanel > *Cron Jobs*, run this every 15 minutes:

   ```
   php /home/<cpanel-user>/public_html/api/crm-retry.php
   ```

4. Send one submission of each type and check it in the CRM.

## Retention

`enquiries/enquiries.jsonl` is a backup, not a database. Set `'retention_days'` in `config.php` once management has agreed a period, and the same cron job deletes older copies. At `0`, or without that line, copies are kept. Queued submissions are deleted as soon as the CRM accepts them.

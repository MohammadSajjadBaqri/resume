# Architecture Rules
- Keep visitor capture behind a validated Edge Function and service-role-only visitor tables so anonymous clients cannot enumerate visit data.
- Share only country with analytics storage; retain route history and duration only for opted-in Singapore and Hong Kong visitors, with admin identity checked server-side against a secret.
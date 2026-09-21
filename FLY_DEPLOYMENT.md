# Deploy to the existing Fly.io app

App: `kevinketonggao` · Region: `iad` · Port: `8080`.

```powershell
& "$env:USERPROFILE\.fly\bin\flyctl.exe" auth login
npm ci
npm test
npm run build
& "$env:USERPROFILE\.fly\bin\flyctl.exe" deploy --remote-only
& "$env:USERPROFILE\.fly\bin\flyctl.exe" status
```

When `flyctl` is already on PATH, the full executable path can be omitted. Authentication must happen through Fly's browser sign-in; never commit tokens. The Dockerfile uses a Node 22 build stage, `npm ci` from the lockfile, and nginx for production. Existing Fly machine sizing is unchanged. Existing machines may start on demand.

Verify the deployed app at https://kevinketonggao.fly.dev/ and confirm the new title, project interactions, mobile navigation, and email links. Capture the previous image/release before deployment to support rollback if needed. Fly authentication is not included in the repository.

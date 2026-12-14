# ChatGPT accounts on a personal VM

This option adds **Settings → OpenAI Accounts** and connects the account's
ChatGPT plan to the normal model picker. Choose an account there, then select
one of its OpenAI models in Agent mode to analyze reports with the same Agent
tools and streaming flow as other models. The separate temporary text chat is
still available from the model picker. No OpenAI API key or OpenCode
credentials are needed.

## Connect an account

Sign in to the private owner app and open [OpenAI Accounts](https://app.inventashif.tech/#openai-accounts).
OpenAI sends the browser back to `127.0.0.1` on your computer. The computer
needs a local connection to the VM for this step. If the browser callback
service is already running, skip the SSH command below.

After logging out of the desktop or moving to a different computer, open
a terminal on the computer running the browser and start a tunnel. Replace
`user@host` with your normal SSH destination and use your usual identity
option if needed.

```sh
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:14855:127.0.0.1:14855 user@host
```

1. In Inventashif AI, open **Settings → OpenAI Accounts → Continue with ChatGPT**.
2. Choose your account and workspace. Authorize plan usage for Inventashif AI.
   Business workspaces may require administrator approval. Return to the
   original settings tab within five minutes. If your browser blocked the
   new tab, select **Open sign-in link**. If the callback cannot connect, check
   the SSH tunnel, cancel the pending sign-in, and start again.
3. Confirm **Active · Plan connected**, choose an OpenAI model from the main
   model picker, switch to Agent mode, then attach or reference a report and
   ask for analysis. Agent prompts and tool results go to the selected account
   through the private VM. This uses your account's available ChatGPT allowance.
4. Repeat with **Add ChatGPT account**. Use **Switch** to change accounts.
   Check that the active label changes, the model list reloads and the
   previous text chat clears. Stop the SSH tunnel with Ctrl+C after login.
   You only need the tunnel for authorization.

## Hosting

Use an owner-only [personal login](private-login.md) deployment over HTTPS.
Enable `PERSONAL_MODE=true`, `NEXT_PUBLIC_PERSONAL_MODE=true` and
`NEXT_PUBLIC_CHATGPT_VM=true` for build and runtime, then rebuild the web
app. The VM needs access to OpenAI and the web app's public signing keys.

### Vercel web app with a private VM

Set the server-only production variable `CHATGPT_VM_URL` to the HTTPS
address of the VM with path `/inventashif-chatgpt`. The web app checks the
owner session and signs each request for the VM. The VM verifies it against
the public keys at `/api/auth/jwks` on `INVENTASHIF_ORIGIN`. The web app
relays account labels, sign-in links, model choices, chat text and replies.
The VM handles OAuth exchange and token renewal.

Build the VM process from this checkout with esbuild for Node 24.

```sh
corepack pnpm dlx esbuild@0.27.0 lib/chatgpt/vm.ts --bundle --platform=node --target=node24 --outfile=/tmp/vm.cjs
```

Install the bundle at `/opt/inventashif-chatgpt/vm.cjs` and
[scripts/inventashif-chatgpt.service](../scripts/inventashif-chatgpt.service)
under `/etc/systemd/system`. Verify the Node executable path and app origin
in the unit. Enable and start `inventashif-chatgpt.service`. For upgrades,
replace the bundle and restart this service. In the VM's HTTPS server,
route exactly `/inventashif-chatgpt` to `127.0.0.1:14854`. Keep port
14855 private. An unsigned POST should return 403.

### Entire web app on the VM

Leave `CHATGPT_VM_URL` unset and use one long-running Next.js process with
a writable home directory, sharing the SSH server's loopback interface.

## Privacy and removal

The VM stores a host ID, registration IDs, account subjects and labels
containing your email with owner-only permissions. The systemd service uses
`/var/lib/inventashif-chatgpt/accounts.json`. A standalone Next.js process
uses `~/.config/inventashif/chatgpt/accounts.json`. Access and refresh tokens
exist only in the VM process's memory. A restart requires signing in again for each saved
account. The selected account is shared across your private owner sessions.

Temporary text chats clear when the chat panel closes. Agent turns use the
normal chat history and tool flow. Both request `store: false` from OpenAI,
and the Agent relay streams Responses API output through the VM.
See [OpenAI’s account guide](https://developers.openai.com/siwc/token-sharing-open-source/profiles-and-sessions)
and [plan usage controls](https://chatgpt.com/settings/usage).

Use **Disconnect** on each account before disabling the feature. If
revocation cannot be confirmed, remove the connection in ChatGPT under
**Settings → Security and login → Login connections**. To disable the panel,
remove `NEXT_PUBLIC_CHATGPT_VM`, rebuild and restart the web service.

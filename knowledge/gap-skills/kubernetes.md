# Kubernetes

Kubernetes failures chain: one over-permissive role binding or missing
network policy enables lateral movement, which reaches secrets, which reach
cloud credentials. Test the chain from whatever foothold scope gives you —
exposed API/kubelet, a compromised pod's service account token, CI kubeconfig,
or a management UI — rather than isolated settings.

## Fingerprinting

- API server on 6443/443 answering discovery paths; anonymous requests map to
  the anonymous user/groups and only get what RBAC explicitly grants them.
- Kubelet ports: 10250 (authenticated) and the deprecated read-only 10255.
- etcd on 2379/2380; dashboard/Rancher/ArgoCD UIs; ingress controller
  fingerprints and admission webhook reachability from the pod network.
- In a pod: service account token mounted under
  `/var/run/secrets/kubernetes.io/serviceaccount/`, cluster DNS resolving
  `*.svc.cluster.local` service names.
- Cloud mapping: EKS IRSA, GKE Workload Identity, AKS workload identity —
  pod identity may double as cloud identity.

## Test checklist

- RBAC: wildcard verbs/resources, cluster-admin bound to workload accounts,
  escalate/bind/impersonate verbs, permissive bindings for anonymous or
  unauthenticated groups, tokens auto-mounted into pods that never call the
  API.
- Exposed APIs: API server with anonymous auth plus permissive bindings,
  kubelet read-only port serving pod/spec/stats, etcd without client-cert
  auth, dashboard skip-login or default tokens, metrics/pprof leakage.
- Admission webhooks: failure policy set to ignore (webhook down = policy
  gone), webhooks covering only some API groups, dry-run quirks, ingress
  admission controllers reachable from pods with powerful service accounts
  (the IngressNightmare pattern — verify controller type/version first).
- Container escape surface: privileged containers, host PID/network
  namespaces, mounted container-runtime sockets, writable hostPath mounts to
  sensitive host directories, broad capabilities (especially SYS_ADMIN) with
  unconfined AppArmor/seccomp, root users, writable root filesystems,
  privilege escalation allowed.
- Network policy: absent policies mean pod-to-pod traffic is open by default;
  egress unrestricted lets pods reach cloud metadata and internal services;
  DNS often exempted (tunneling); label-based selection that attackers can
  squat if they control pod labels.
- Secrets: values base64-only in etcd, credentials in ConfigMaps, secrets in
  environment variables (visible via procfs/inspect/crash dumps), Helm
  release secrets holding full chart values, tokens in CI artifacts.
- Supply chain: mutable image tags without digest pinning, no signature or
  admission policy, untrusted Helm charts/hooks, CI with broad cluster
  rights and no scanning.
- Token reuse: service account tokens valid beyond their pod, CI deploy
  tokens with create/delete rights, impersonation rights over other accounts.
- Kubelet direct access: node kubelet reachable independently of the API
  server, anonymous kubelet endpoints listing/running pods.
- Resource quotas absent (exhaustion/noisy-neighbor) — note only, DoS testing
  usually out of scope.

## Key probes

- From any authorized context: whoami plus a can-i listing to size the blast
  radius before probing further.
- Unauthenticated GET on API discovery and namespaces paths; kubelet
  read-only `/pods` on nodes in scope — 401/403 means auth is working.
- From a pod: read own mounted token's permissions, resolve cluster service
  DNS, test reachability to one other namespace and to the cloud metadata
  address (bounded, read-only).
- Inspect workload specs for privileged/host-namespace/socket-mount settings
  and image references without digests.

## False-positive guards

- can-i saying yes where admission controllers/policy engines still block the
  actual operation — attempt the harmless real action before claiming.
- Kubelet/API reachable but returning 401/403: authentication working as
  intended.
- No NetworkPolicy objects but a CNI-level default-deny (e.g. global policy)
  actually enforcing isolation — prove with a connection test.
- Mounted token that is tightly scoped and admission-controlled.
- Mutable tags pulled from a private registry with immutable-tag enforcement.
- Anonymous discovery endpoints (version/health) are normally public.

## Evidence bar (six-criteria gate)

Access beyond intended scope demonstrated: cross-namespace secret read,
exec into another team's pod, escalation chain from foothold to cluster-admin
or node, host filesystem/process visibility without destructive actions, or
metadata credentials reached from a pod (scope shown, values redacted).
Show the binding/spec/policy gap that enables each hop. Leaked tokens and
kubeconfigs are observation-only unless least-privilege validation shows
real access. Reproducible, in scope, qualified, eligible — cluster scope is
often tightly bounded in programmes, so confirm assets before probing.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.

# Operate the practice bookshop

From [Level 3](https://full-stack-architecture.vercel.app/#/industry/release), use a local machine with Docker and a POSIX shell. Work inside `examples/bookshop`. The service calculates quotes from fictional data. It has no persistent database. Use an isolated local Docker engine, not a shared or remote context. Check `docker context show` first. The first build downloads a Node base image.

## 1. Follow a real request

```sh
docker build -t bookshop-lab:v1 .
docker run --name bookshop-practice --read-only -d -p 127.0.0.1:3138:3138 bookshop-lab:v1
docker top bookshop-practice
docker logs bookshop-practice
curl -i http://127.0.0.1:3138/healthz
curl -i -H 'Content-Type: application/json' -d '{"qty":2}' http://127.0.0.1:3138/api/quote
curl -i -H 'Content-Type: application/json' -d '{"qty":4}' http://127.0.0.1:3138/api/quote
```

The image build runs the test suite. Docker starts a Linux process inside a container and maps a loopback port to its listening socket. On Linux, compare `ss -ltn` with the port mapping shown by `docker port bookshop-practice`. Record HTTP 200 and ready, HTTP 200 with total 500 and HTTP 409 with an over-limit message. A healthy process alone cannot establish that prices are correct.

When finished, run `docker stop bookshop-practice` and `docker rm bookshop-practice` for this exercise container.

## 2. Plan a change with Terraform

Use a fresh practice directory with the supplied main.tf and a local Docker daemon. Keep the state, local plan and provider cache private. Terraform initialization downloads the provider. Review the provider and generated lock file before applying changes.

```sh
export TF_VAR_image_id="$(docker image inspect bookshop-lab:v1 --format '{{.Id}}')"
terraform init
terraform validate
terraform plan -out=practice.plan
terraform show practice.plan
```

Expect one local container called bookshop-tf-practice. Stop if the target or proposed resources differ. Running `terraform apply practice.plan` creates that local container. Try the requests from part one on port 3139. Run `terraform plan` again and explain why there should be no changes. Use `terraform plan -destroy` in the same isolated directory, check that only the exercise container appears, then use `terraform destroy` to remove it. A plan can contain sensitive values. Keep it out of Git.

## 3. Rehearse a failed rollout on a local kind cluster

Use kind and kubectl. The following commands create a new local cluster. Choose an unused name and stop if creation fails. All kubectl commands below specify its context.

```sh
kind create cluster --name shop-practice
kind load docker-image bookshop-lab:v1 --name shop-practice
kubectl --context kind-shop-practice apply -f ops.yaml
kubectl --context kind-shop-practice rollout status deployment/bookshop --timeout=120s
kubectl --context kind-shop-practice get pods
kubectl --context kind-shop-practice port-forward service/bookshop 3140:80
```

With port forwarding active, repeat the quote requests on port 3140 in another terminal. Stop forwarding with Ctrl+C. The Service uses a label to find ready pods. The readiness probe confirms the server can answer HTTP. A separate functional test still checks the result.

```sh
kubectl --context kind-shop-practice set image deployment/bookshop shop=bookshop-lab:missing
kubectl --context kind-shop-practice get pods
kubectl --context kind-shop-practice describe deployment bookshop
kubectl --context kind-shop-practice rollout history deployment/bookshop
kubectl --context kind-shop-practice rollout undo deployment/bookshop
kubectl --context kind-shop-practice rollout status deployment/bookshop --timeout=120s
```

The new image is deliberately absent. The local-only image policy prevents a registry pull. Explain why the old ready pods stay up with zero allowed unavailable replicas. Confirm both pods are ready again and repeat the quote test. Record the failed revision, recovery time and result. When the lab is complete, delete only the new disposable cluster using `kind delete cluster --name shop-practice`.

## 4. Compare a hosted preview

Use the [deployment verifier](https://full-stack-architecture.vercel.app/#/studio/desk/deploy) with your own practice project. Check usage costs and public visibility before creation. Compare receipts across versions. Vercel serves the example through its API function and public folder. The local container manifest is a separate exercise. Keep actual customer information and credentials out of both.

## References

- [Docker provider for Terraform](https://registry.terraform.io/providers/kreuzwerker/docker/latest/docs/resources/container)
- [Kubernetes readiness checks](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)
- [kind local images](https://kind.sigs.k8s.io/docs/user/quick-start/#loading-an-image-into-your-cluster)
- [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/)


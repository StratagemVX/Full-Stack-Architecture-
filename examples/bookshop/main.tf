terraform {
  required_version = ">= 1.5.0"
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

variable "image_id" {
  type        = string
  description = "Local image ID printed by docker image inspect"
  validation {
    condition     = can(regex("^sha256:[0-9a-f]{64}$", var.image_id))
    error_message = "Supply the local image ID including its sha256 prefix."
  }
}

resource "docker_container" "practice" {
  name      = "bookshop-tf-practice"
  image     = var.image_id
  read_only = true
  ports {
    internal = 3138
    external = 3139
    ip       = "127.0.0.1"
  }
}

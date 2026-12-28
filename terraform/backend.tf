terraform {
  backend "s3" {
    bucket       = "kason-terraform-state-829649332909"
    key          = "cloud-resume/terraform.tfstate"
    region       = "us-east-2"
    profile      = "kasonaws"
    encrypt      = true
    use_lockfile = true
  }
}
terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region  = "us-east-2"
  profile = "kasonaws"
}

provider "aws" {
  alias   = "virginia"
  region  = "us-east-1"
  profile = "kasonaws"
}

resource "aws_s3_bucket" "website" {
  bucket = "kason-net-829649332909"

  tags = {
    Project     = "KASON.NET"
    Environment = "Portfolio"
    ManagedBy   = "Terraform"
  }
}
resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "website" {
  bucket = aws_s3_bucket.website.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}
resource "aws_cloudfront_origin_access_control" "website" {
  name                              = "kason-net-oac"
  description                       = "OAC for KASON.NET"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}
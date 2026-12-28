resource "aws_route53_zone" "website" {
  name = "kasonwatt.com"

  tags = {
    Project   = "KASONWATT.COM"
    ManagedBy = "Terraform"
  }
}
resource "aws_route53_record" "website" {
  zone_id = aws_route53_zone.website.zone_id
  name    = "kasonwatt.com"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.website.domain_name
    zone_id                = aws_cloudfront_distribution.website.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.website.zone_id
  name    = "www.kasonwatt.com"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.website.domain_name
    zone_id                = aws_cloudfront_distribution.website.hosted_zone_id
    evaluate_target_health = false
  }
}
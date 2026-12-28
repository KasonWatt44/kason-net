KasonWatt.com
This project was created as a way to validate my skills in cloud computing and DevOps. It also serves as my professional online portfolio.

Website: https://kasonwatt.com

GitHub: https://github.com/KasonWatt44/kason-net

How It Started
This was probably my third or fourth attempt at the AWS Cloud Resume Challenge. I wanted to build something that would give me hands-on experience with AWS rather than just studying services and answering certification questions.

Around the same time, I built a simple Pong game to practice working with Docker. I eventually decided to include it in my portfolio.

I also wanted the website to have some personality. I've always liked retro computing, so I took inspiration from Quantum Link and other early online services instead of going with a traditional developer portfolio design.

How It's Built
The website uses HTML, CSS, and JavaScript.

For the AWS infrastructure, I used:

S3 to store the website files.
CloudFront to deliver the website over HTTPS.
Route 53 to manage DNS.
AWS Certificate Manager for the SSL/TLS certificate.
Terraform to provision and manage infrastructure.
GitHub Actions to automate deployments.
The domain is registered through Namecheap.

I chose static hosting because the website doesn't need a continuously running server. This also helps keep AWS costs low.

Terraform
All of the website infrastructure is defined using Terraform.

I initially stored Terraform state locally, but later migrated it to a dedicated S3 bucket with versioning, encryption, and state locking.

This gave me practical experience with managing infrastructure state and understanding why it needs to be protected.

CI/CD
I configured GitHub Actions to automatically deploy website updates whenever I push changes to the main branch.

The workflow:

Checks out the repository.
Authenticates to AWS using OIDC.
Uploads the website files to S3.
Invalidates the CloudFront cache.
This means I can update my website without manually uploading files through the AWS Console.

Security
I wanted to avoid using permanent AWS access keys wherever possible.

For local administration, I configured IAM Identity Center with MFA and temporary credentials.

For GitHub Actions, I created a dedicated IAM role with permissions limited to deploying website files and invalidating my CloudFront distribution.

The website's S3 bucket is private and uses CloudFront Origin Access Control.

Troubleshooting
Not everything worked on the first attempt.

One of the more interesting problems involved GitHub Actions failing to authenticate with AWS.

The workflow kept returning:

Not authorized to perform sts:AssumeRoleWithWebIdentity

After checking the IAM configuration, I used CloudTrail to investigate the failed authentication requests.

I discovered that the OIDC subject claim GitHub was sending didn't match the value in my IAM role's trust policy.

After correcting the mismatch, the pipeline worked.

This was probably one of the more valuable troubleshooting experiences in the project because it forced me to investigate the actual authentication process instead of randomly changing permissions.

Pong. No Really, That's It.
Pong was originally a separate project I built to practice Docker.

I containerized the game using Nginx and tested it locally.

The game includes:

Player vs. CPU
Local multiplayer
First-to-10 scoring
Three-second countdown
Restart functionality
Since the game runs entirely in the browser, I decided to host the public version as static content alongside my portfolio.

There wasn't much reason to pay for a continuously running container just to host Pong.

Play it here: https://kasonwatt.com/arcade/

What I Learned
This project helped me get more comfortable with:

Terraform and Infrastructure as Code
AWS IAM and Identity Center
S3 and CloudFront
DNS configuration and HTTPS certificates
GitHub Actions and CI/CD
OIDC authentication
Terraform remote state
Troubleshooting AWS infrastructure
More importantly, I got to work through the entire process of taking something from local development to a publicly accessible website.

What's Next?
I'd like to continue improving the project by adding infrastructure validation, monitoring, and additional automation.

I also plan to use the portfolio to showcase future projects as I continue developing my DevOps skills.
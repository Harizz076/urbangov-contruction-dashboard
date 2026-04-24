#!/usr/bin/env python3
import json
import os
import sys
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# CivicWatch CGI API
# Handles email alerts without a persistent Node.js process.

def send_email(to_email, subject, html_content):
    # SMTP credentials usually come from the server environment in a CGI context
    host = os.environ.get('SMTP_HOST', "smtp.gmail.com")
    port = int(os.environ.get('SMTP_PORT', 587))
    user = os.environ.get('SMTP_USER', "katarinatorex@gmail.com")
    password = os.environ.get('SMTP_PASS', "facqqackeqxibqvl")
    sender = os.environ.get('SMTP_FROM', 'CivicWatch <katarinatorex@gmail.com>')

    if not host or not user:
        return {"success": True, "mocked": True, "info": "SMTP not configured"}

    msg = MIMEMultipart('alternative')
    msg['Subject'] = subject
    msg['From'] = sender
    msg['To'] = to_email

    part = MIMEText(html_content, 'html')
    msg.attach(part)

    try:
        with smtplib.SMTP(host, port) as server:
            if port != 465:
                server.starttls()
            server.login(user, password)
            server.sendmail(sender, to_email, msg.as_string())
        return {"success": True}
    except Exception as e:
        return {"success": False, "error": str(e)}

def main():
    # CGI response headers
    print("Content-Type: application/json")
    print("Access-Control-Allow-Origin: *") # For dev flexibility
    print("Access-Control-Allow-Headers: Content-Type")
    print("Access-Control-Allow-Methods: POST, OPTIONS")
    print("") # End of headers
    
    try:
        method = os.environ.get('REQUEST_METHOD', 'GET')
        
        # Handle CORS preflight
        if method == 'OPTIONS':
            return

        if method != 'POST':
            print(json.dumps({"error": "Method not allowed"}))
            return

        # Read JSON body
        body = sys.stdin.read()
        if not body:
            print(json.dumps({"error": "Empty request body"}))
            return
            
        data = json.loads(body)
        email = data.get('email')
        action = data.get('action') # 'otp' or 'demo'

        if not email:
            print(json.dumps({"error": "Email is required"}))
            return

        if action == 'otp':
            otp = "7177"
            subject = "Your CivicWatch Verification Code"
            html = f"""
            <div style="font-family: 'Courier New', Courier, monospace; background-color: #f4f4f4; padding: 40px; color: #1a1a1a;">
                <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 2px solid #1a1a1a; padding: 30px;">
                    <h1 style="border-bottom: 2px solid #1a1a1a; padding-bottom: 10px;">CivicWatch</h1>
                    <p>Use the following code to verify your email address:</p>
                    <div style="font-size: 32px; font-weight: bold; text-align: center; margin: 30px 0; padding: 20px; border: 1px dashed #1a1a1a;">{otp}</div>
                </div>
            </div>
            """
            result = send_email(email, subject, html)
            print(json.dumps(result))

        elif action == 'demo':
            subject = "CivicWatch - Road Construction Alerts"
            html = """

<div style="background:#111;padding:20px 12px;font-family:'Courier New',Courier,monospace;">
  <div style="max-width:480px;margin:0 auto;border:2px solid #fff;">

    <div style="background:#fff;color:#000;padding:12px 20px;display:flex;align-items:center;gap:8px;">
      <div style="width:8px;height:8px;background:#000;border-radius:50%;flex-shrink:0;"></div>
      <span style="font-weight:700;font-size:12px;letter-spacing:2px;text-transform:uppercase;">CivicWatch</span>
      <span style="margin-left:auto;font-size:10px;opacity:0.5;white-space:nowrap;">Gachibowli · CMC</span>
    </div>

    <div style="background:#c00;color:#fff;text-align:center;padding:10px;font-size:11px;font-weight:700;letter-spacing:2px;">
      CONSTRUCTION DISRUPTION ALERT
    </div>

    <div style="padding:24px 20px;">

      <h1 style="color:#fff;font-size:18px;margin:0 0 4px;line-height:1.3;">IIIT-H Junction<br>Active Construction</h1>
      <p style="color:#777;font-size:11px;margin:0 0 20px;letter-spacing:1px;">GACHIBOWLI · ONGOING · TARGET 2028</p>

      <p style="color:#ccc;font-size:14px;line-height:1.8;margin:0 0 20px;">
        Deep excavation and pillar works are underway at the IIIT-H junction. <strong style="color:#fff;">Expect significant disruption</strong> to daily commutes for the foreseeable future.
      </p>

      <div style="border:1px solid #3a1a1a;background:#1a0000;padding:16px;margin-bottom:14px;">
        <p style="color:#f99;font-size:11px;letter-spacing:2px;margin:0 0 12px;font-weight:700;">TRAFFIC RESTRICTIONS</p>
        <ul style="color:#ddd;font-size:14px;margin:0;padding-left:18px;line-height:2.2;">
          <li>Partial lane closures at IIIT-H junction</li>
          <li>Serilingampally–Gachibowli corridor congestion</li>
          <li>DLF Road & ISB Road access disrupted</li>
          <li>Heavy vehicles may face rerouting</li>
        </ul>
      </div>

      <div style="border:1px solid #333;padding:16px;margin-bottom:14px;">
        <p style="color:#888;font-size:11px;letter-spacing:2px;margin:0 0 10px;">AFFECTED AREAS</p>
        <p style="color:#ddd;font-size:14px;margin:0;line-height:2;">
          Gachibowli · Serilingampally<br>
          Madhapur · Hitech City<br>
          Manikonda · Tellapur · BHEL
        </p>
      </div>

      <div style="border:1px solid #1a1a3a;background:#0a0a1a;padding:14px 16px;margin-bottom:20px;">
        <p style="color:#aaa;font-size:12px;margin:0 0 12px;line-height:1.6;">Official notice by Cyberabad Municipal Corporation (CMC)</p>
        <a href="https://cdma.telangana.gov.in" style="display:block;text-align:center;border:1px solid #66f;color:#aaf;font-size:12px;font-weight:700;letter-spacing:1px;padding:12px;text-decoration:none;text-transform:uppercase;">
          View CMC Notice ↗
        </a>
      </div>

      <a href="https://urbangov-contruction-dashboard.vercel.app/"
         style="display:block;text-align:center;background:#fff;color:#000;padding:16px;text-decoration:none;font-weight:700;font-size:13px;letter-spacing:2px;text-transform:uppercase;">
        Track This Project ↗
      </a>

    </div>

    <div style="border-top:1px solid #222;padding:16px 20px;text-align:center;">
      <p style="color:#444;font-size:11px;margin:0 0 10px;line-height:1.8;">
        Demo Mail · CIVICWATCH<br>Digital City Course Project, IIIT Hyderabad
      </p>
      <a href="#unsubscribe" style="display:inline-block;border:1px solid #333;color:#666;font-size:11px;letter-spacing:1px;padding:8px 20px;text-decoration:none;text-transform:uppercase;">
        Unsubscribe
      </a>
    </div>

  </div>
</div>

"""
            result = send_email(email, subject, html)
            print(json.dumps(result))
        
        else:
            print(json.dumps({"error": f"Invalid action: {action}"}))

    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    main()

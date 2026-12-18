# Mail a copy of every quotation

The quotation maker is a plain web page, and a web page cannot send e-mail by itself.
This small Google Apps Script does the sending from your own Gmail account. It is free.

## Set it up once

1. Sign in to Google as **ekanshmangal102@gmail.com** and open https://script.google.com
2. Click **New project**. Delete the sample code, paste everything from `mail-copy.gs`, and save.
3. Click **Deploy > New deployment**. For the type choose **Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**.
5. Google asks you to authorise the script to send e-mail as you. Allow it.
6. Copy the **Web app URL**. It ends with `/exec`.
7. Open `mail-config.js` in this repository and paste the URL between the quotes after `url:`.
8. Commit and push. Phones pick it up on the second open after that.

## Check it

Open the page, make a quotation and press Download PDF. Under the buttons it should say
"Copy mailed to ekanshmangal102@gmail.com", and the mail should arrive with the file attached.

## Good to know

- The recipient is written inside the script, so nobody can use the address to mail anyone else.
- The key in `mail-config.js` and in the script must match. It only keeps casual misuse out, because the page is public.
- Saving and then sharing the same quotation mails one copy, not two.
- Without internet the copy waits on the phone and is mailed the next time the page is open and online.
- A phone can switch its own copies off with the tick box under the buttons.
- If you change the script later, use **Deploy > Manage deployments**, edit the deployment and pick **New version**. The URL stays the same.

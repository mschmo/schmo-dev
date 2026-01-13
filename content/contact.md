+++
title = 'Contact'
draft = false
custom_js = ['contact.js']
+++
You can send me an anonymous message with the form below. I won't know who you are unless you tell me in the message, so feel free to speak your mind.

{{< raw-html >}}
<!-- note to self: maybe use custom template instead of raw-html? -->
<div id="contact-form-area">
    <span id="notifications"></span>
    <form id="contact-form">
        <label for="reason">Reason for message:</label>
        <select id="reason" name="reason">
            <option value="quest" selected="selected">Seeking help on a quest</option>
            <option value="hey">Just saying hey</option>
            <option value="spam">Solicitation</option>
            <option value="other">Other</option>
        </select>
        <p></p>
        <label for="message">Message:</label>
        <textarea id="message" name="message"></textarea>
        <input id="contact-submit" type="submit" value="Send">
    </form>
</div>
{{< /raw-html >}}

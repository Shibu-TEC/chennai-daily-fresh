# 🔧 WhatsApp Error 63016 - Complete Fix Guide

## ❌ What is Error 63016?

```
Error 63016: Channels message cannot have same 'From' and 'To'
OR
Error 63049: Meta chose not to deliver this WhatsApp marketing message
```

**Root Cause:** You're trying to send a **free-form message** outside the **24-hour customer service window** without using an approved template.

---

## ⏰ WhatsApp 24-Hour Window Rules

| Scenario | Allowed | Method |
|----------|---------|--------|
| **Within 24h of customer's last message** | ✅ YES | Free-form text (no template) |
| **After 24h window expires** | ❌ NO | Free-form blocks at error 63016 |
| **After 24h window - Using approved template** | ✅ YES | Template with `content_sid` |
| **Cold outreach (never messaged)** | ❌ NO | Free-form blocks |
| **Cold outreach (using approved template)** | ✅ YES | Template with `content_sid` |

---

## ✅ Solution: Use Approved Template

### **Your Approved Template:**
```
Template Name: promo
Content SID: HXdb915c48993088c6b59bc8a7e6f7593c
Status: ✅ APPROVED
Category: Marketing
```

**Template Body:**
```
Hello {{1}}! 🛒

Your favourite store Thavaram has a special offer:

{{2}}

{{3}}

Valid until {{4}}.

Order now at thavaram.in
```

---

## 🚀 Step-by-Step Fix

### **Step 1: In Thavaram Admin Panel**

Go to: **Admin → Messaging → Broadcast**

### **Step 2: Select Settings**

```
Send To: All Customers (or specific segment)
Toggle: Use Template (✓ checked)
```

### **Step 3: Fill Template SID**

```
Template Content SID: HXdb915c48993088c6b59bc8a7e6f7593c
```

### **Step 4: Fill ALL 4 Variables**

| Variable | Example | What to Fill |
|----------|---------|-------------|
| **{{1}}** | `Rajesh Kumar` | Customer name |
| **{{2}}** | `🥬 Fresh Vegetables - 20% OFF 🌾 Organic Grains - Buy 2 Get 1 🧴 Natural Products - New arrivals` | Offers (can be multiple) |
| **{{3}}** | `Use code THAVARAM20` | Promo code with instruction |
| **{{4}}** | `This Sunday` | Expiry date |

### **Step 5: Send**

Click: **Send WhatsApp Broadcast** ✅

---

## 📋 Real Example

### **What you fill in:**

```
{{1}} = Priya Sharma
{{2}} = 🥬 Fresh Vegetables - 25% OFF
       🌾 Organic Rice - New stock
       🧴 Cold Pressed Oil - Free shipping
{{3}} = Use code ORGANIC25
{{4}} = End of August
```

### **What customer receives:**

```
Hello Priya Sharma! 🛒

Your favourite store Thavaram has a special offer:

🥬 Fresh Vegetables - 25% OFF
🌾 Organic Rice - New stock
🧴 Cold Pressed Oil - Free shipping

Use code ORGANIC25

Valid until End of August.

Order now at thavaram.in
```

---

## 🔍 Troubleshooting

### **Still getting Error 63016?**

**Check these:**

1. **Is the template APPROVED?**
   - Go to: https://console.twilio.com/us1/develop/sms/content-template-builder
   - Look for template: `promo`
   - Status should be: **🟢 APPROVED** (green)
   - ✅ Your template IS approved

2. **Are all 4 variables filled?**
   - {{1}} Customer name — ✅ Required
   - {{2}} Offer details — ✅ Required
   - {{3}} Promo code — ✅ Required
   - {{4}} Valid until — ✅ Required
   - Don't leave any empty!

3. **Is the Content SID correct?**
   - Your SID: `HXdb915c48993088c6b59bc8a7e6f7593c`
   - Verify it matches exactly in Twilio Console

4. **Are recipients opted-in?**
   - WhatsApp requires customers to have opted-in
   - Send only to customers who have:
     - ✅ Purchased from you before
     - ✅ Saved your business contact
     - ✅ Opted-in to receive messages
   - Not to:
     - ❌ Random phone numbers
     - ❌ Numbers without purchase history

---

## 📋 Customer Opt-In Requirements

WhatsApp **requires explicit opt-in**. Only send to customers who:

1. **Have messaged you first** ✅
2. **Have purchased from you** ✅
3. **Have subscribed to notifications** ✅
4. **Have explicitly opted-in** ✅

**Do NOT send to:**
- ❌ Random lists
- ❌ Contacts who never ordered
- ❌ People who haven't opted-in

---

## 🎯 Why Error 63016 Happens

```
Flow 1: FREE-FORM MESSAGE (within 24h) ✅
├─ Customer messaged you at 2 PM
├─ You reply until 2 PM next day = OK ✅
└─ After 2 PM next day = ERROR 63016 ❌

Flow 2: FREE-FORM MESSAGE (after 24h) ❌
├─ Customer messaged you 30 days ago
├─ You try to send free-form message = ERROR 63016 ❌
└─ Solution: Use approved template ✅

Flow 3: TEMPLATE MESSAGE (anytime) ✅
├─ Customer subscribed to your business
├─ You have approved template
├─ Send anytime with template = OK ✅
└─ Error 63016 won't occur ✅
```

---

## ✅ Correct Workflow

```
BEFORE (Wrong - causes Error 63016):
Admin fills in free-form message
→ System sends as body="Hello..."
→ Outside 24h window
→ Twilio rejects with Error 63016 ❌

AFTER (Correct - uses template):
Admin fills in template SID
Admin fills in {{1}}, {{2}}, {{3}}, {{4}}
→ System sends with contentSid="HXdb915c..."
→ System sends contentVariables={"1":"Rajesh",...}
→ Works anytime ✅
→ No Error 63016 ❌
```

---

## 🔧 Code Implementation (Already Fixed)

Your backend (`server/src/routes/whatsapp.ts`) already has:

```typescript
if (template_sid) {
  opts.contentSid = template_sid  // Use template SID
  const cv = fmtVars(template_vars || {})
  if (cv) opts.contentVariables = cv  // Pass variables
} else {
  opts.body = message  // Free-form (only 24h window)
}
```

**Frontend updated** to support all 4 variables:

```typescript
const vars: any = {}
if (broadcastForm.var1) vars['1'] = broadcastForm.var1  // {{1}}
if (broadcastForm.var2) vars['2'] = broadcastForm.var2  // {{2}}
if (broadcastForm.var3) vars['3'] = broadcastForm.var3  // {{3}}
if (broadcastForm.var4) vars['4'] = broadcastForm.var4  // {{4}}
```

---

## 🚀 Quick Fix Checklist

- [ ] Template is approved in Twilio ✅ (promo template IS)
- [ ] Using template SID: `HXdb915c48993088c6b59bc8a7e6f7593c`
- [ ] Filled {{1}} (customer name)
- [ ] Filled {{2}} (offer details)
- [ ] Filled {{3}} (promo code)
- [ ] Filled {{4}} (valid until date)
- [ ] Clicked "Use Template" toggle ✓
- [ ] Clicked "Send WhatsApp Broadcast"
- [ ] Wait for delivery ✅

---

## 📚 Additional Resources

### **Twilio Documentation**
- Content Templates: https://console.twilio.com/us1/develop/sms/content-template-builder
- WhatsApp Templates: https://www.twilio.com/docs/whatsapp/whatsapp-templates

### **Meta WhatsApp Requirements**
- Opt-in Requirements: https://developers.facebook.com/docs/whatsapp/cloud-api/reference/message-template
- 24-Hour Window: https://developers.facebook.com/docs/whatsapp/cloud-api/users/24-hours-window

---

## ✨ Summary

**Error 63016 = Trying to send free-form message outside 24h window**

**Solution = Use approved template with all 4 variables filled**

**Your template is ready. Just fill the variables and send!** 🎉

---

## 🎯 Next Steps

1. Go to: **Admin → Messaging → Broadcast**
2. Select: **Use Template** ✓
3. Fill: **HXdb915c48993088c6b59bc8a7e6f7593c**
4. Enter: **All 4 variables**
5. Click: **Send WhatsApp Broadcast** ✅
6. Watch: Messages deliver successfully! 🚀

---

**Problem solved! No more Error 63016.** ✅

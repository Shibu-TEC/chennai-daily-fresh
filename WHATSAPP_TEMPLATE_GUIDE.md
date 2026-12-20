# 📱 WhatsApp Template - Complete Usage Guide

## ✅ Your Approved Template

```
Template Name:  promo
Content SID:    HXdb915c48993088c6b59bc8a7e6f7593c
Status:         ✅ APPROVED by Meta
Language:       English
Category:       Marketing
Variables:      4 ({{1}}, {{2}}, {{3}}, {{4}})
```

---

## 📝 Template Structure

### **Body Text:**
```
Hello {{1}}! 🛒

Your favourite store Thavaram has a special offer:

{{2}}

{{3}}

Valid until {{4}}.

Order now at thavaram.in
```

### **Variables:**

| # | Name | Type | Example |
|---|------|------|---------|
| **{{1}}** | Customer Name | Text | Rajesh, Priya, Arjun |
| **{{2}}** | Offers | Text (multiline OK) | 🥬 Fresh Veg - 20% OFF 🌾 Grains - Free... |
| **{{3}}** | Promo Code | Text | Use code THAVARAM20 |
| **{{4}}** | Valid Until | Text | This Sunday, 31 August |

---

## 🎯 How to Send

### **Step 1: Open Admin Panel**
```
Dashboard → Messaging → Broadcast tab
```

### **Step 2: Configure**
```
Send To:        All Customers / Active / Inactive / Subscribers
Use Template:   ✓ (checked)
Template SID:   HXdb915c48993088c6b59bc8a7e6f7593c
```

### **Step 3: Fill Variables**
```
{{1}} Customer Name:   [Customer name or leave for auto]
{{2}} Offers:          [Product offers - can have line breaks]
{{3}} Promo Code:      [Code with instruction]
{{4}} Valid Until:     [Date or "This weekend"]
```

### **Step 4: Send**
```
Click: Send WhatsApp Broadcast
Wait: 5-60 seconds for delivery
Check: Results showing sent/failed count
```

---

## 📋 Real Examples

### **Example 1: Vegetable Campaign**

**Input:**
```
{{1}} = Sharma Family
{{2}} = 🥬 Leafy Greens - 30% OFF
        🥕 Root Vegetables - Fresh picked
        🍅 Tomatoes - Organic certified
{{3}} = Use code VEGGIE30 at checkout
{{4}} = This Friday midnight
```

**Customer Receives:**
```
Hello Sharma Family! 🛒

Your favourite store Thavaram has a special offer:

🥬 Leafy Greens - 30% OFF
🥕 Root Vegetables - Fresh picked
🍅 Tomatoes - Organic certified

Use code VEGGIE30 at checkout

Valid until This Friday midnight.

Order now at thavaram.in
```

---

### **Example 2: Health Products**

**Input:**
```
{{1}} = Rajesh
{{2}} = 🧴 Cold Pressed Oils - 20% OFF
        🍯 Raw Honey - Free jar
        🌱 Herbs - New arrivals
{{3}} = Code: HEALTH20
{{4}} = 30 August
```

**Customer Receives:**
```
Hello Rajesh! 🛒

Your favourite store Thavaram has a special offer:

🧴 Cold Pressed Oils - 20% OFF
🍯 Raw Honey - Free jar
🌱 Herbs - New arrivals

Code: HEALTH20

Valid until 30 August.

Order now at thavaram.in
```

---

### **Example 3: Monsoon Special**

**Input:**
```
{{1}} = Priya
{{2}} = 🌱 Fresh Greens - 25% OFF
        🥒 Pickles - Bulk buy save more
        🌶️ Spices - Premium selection
{{3}} = Use MONSOON25
{{4}} = End of season
```

**Customer Receives:**
```
Hello Priya! 🛒

Your favourite store Thavaram has a special offer:

🌱 Fresh Greens - 25% OFF
🥒 Pickles - Bulk buy save more
🌶️ Spices - Premium selection

Use MONSOON25

Valid until End of season.

Order now at thavaram.in
```

---

## 🚫 Common Mistakes to Avoid

### **❌ Mistake 1: Not Filling All Variables**
```
DON'T: Leave {{4}} empty
ERROR: Message may not send

DO: Fill all 4 variables
    {{1}} = Rajesh
    {{2}} = Offers here
    {{3}} = Code here
    {{4}} = Date here
```

### **❌ Mistake 2: Sending Free-form Instead**
```
DON'T: Type message directly in text area
       Error 63016 if outside 24h window!

DO: Click "Use Template" ✓
    Enter Template SID
    Fill variables
    Send
```

### **❌ Mistake 3: Wrong SID**
```
DON'T: Paste random SID from somewhere else

DO: Use YOUR approved SID:
    HXdb915c48993088c6b59bc8a7e6f7593c
```

### **❌ Mistake 4: Sending to Cold Contacts**
```
DON'T: Send marketing to people who never bought
       WhatsApp will block it

DO: Send only to:
    ✅ Existing customers
    ✅ People who have opted-in
    ✅ People who have messaged you
```

---

## 📊 Delivery Troubleshooting

### **Status: "Undelivered"**

**Causes:**
1. Recipient number invalid
2. Recipient not opted-in
3. Recipient blocked your number
4. Meta blocked due to compliance

**Fix:**
- Verify number format (10 digits, India)
- Ask recipient to save your contact
- Ask for explicit opt-in
- Check compliance with Meta policies

### **Status: "Sent but not Delivered"**

**Possible:**
- Network issue on recipient's device
- WhatsApp not running
- Phone offline

**What to do:**
- Wait 1-2 hours
- Check if read receipt comes later
- Try again if person didn't see

### **Error 63016 (Message Rejected)**

**Means:**
- Free-form message outside 24h window
- Recipient not opted-in
- Invalid phone number

**Fix:**
- Use template (you're using it ✓)
- Verify recipient opted-in
- Check phone number format

---

## 🎯 Best Practices

### **✅ DO:**
- ✅ Fill all 4 variables
- ✅ Use template SID provided
- ✅ Send to opted-in customers only
- ✅ Include emoji for better engagement
- ✅ Make offers clear and specific
- ✅ Include valid until date
- ✅ Test with 1-2 numbers first
- ✅ Monitor delivery status

### **❌ DON'T:**
- ❌ Send to cold/random numbers
- ❌ Leave variables empty
- ❌ Use multiple templates for same campaign
- ❌ Send repetitive messages
- ❌ Make offers unclear
- ❌ Forget to include expiry date
- ❌ Send without opt-in
- ❌ Bypass the template system

---

## 🚀 Campaign Calendar

### **Week 1: Vegetables**
```
{{2}} = 🥬 Fresh Vegetables - 25% OFF
        🥕 Organic Carrots - Premium quality
        🍅 Ripe Tomatoes - Farm fresh
{{3}} = Use code FRESH25
{{4}} = Sunday midnight
```

### **Week 2: Oils & Ghee**
```
{{2}} = 🧈 A2 Cow Ghee - 15% OFF
        🍯 Raw Honey - Buy 2 Save more
        🥛 Organic Butter - New stock
{{3}} = Use code GHEE15
{{4}} = Next Sunday
```

### **Week 3: Spices & Powders**
```
{{2}} = 🌶️ Organic Spices - 20% OFF
        🥣 Health Mix - Free sample
        🌿 Herbal Powders - Ayurvedic
{{3}} = Use code SPICE20
{{4}} = Week end
```

### **Week 4: Seasonal Special**
```
{{2}} = 🌱 Monsoon Greens - 30% OFF
        🥒 Traditional Pickles - Festival offer
        🌾 Organic Rice - Bulk discount
{{3}} = Use code MONSOON30
{{4}} = Month end
```

---

## 📈 Performance Tracking

### **After Each Campaign, Check:**

```
✓ Total Sent:     How many customers received?
✓ Delivered:      How many actually got it?
✓ Failed:         Any delivery issues?
✓ Read Rate:      % who opened message
✓ Click Through:  % who tapped link
✓ Conversion:     % who placed order
```

**Good targets:**
- Delivery: 95%+ (most sent successfully)
- Read: 60%+ (majority open)
- Conversion: 5-10% (ordering from promo)

---

## 💡 Tips for Higher Engagement

### **1. Timing**
- Send between 9 AM - 6 PM
- Avoid late night (8 PM - 8 AM)
- Tuesday-Thursday best engagement

### **2. Personalization**
- Use actual customer name in {{1}}
- Reference their order history
- Segment by purchase behavior

### **3. Offers**
- Be specific (not just "sale")
- Include percentage/amount
- Show urgency (limited time)

### **4. Promo Codes**
- Make them easy to remember
- Make them easy to type
- Show in multiple places

### **5. CTA**
- "Order now at thavaram.in" is good
- Can add: "Reply YES to order"
- Can add: "Call us now"

---

## ✅ Pre-Send Checklist

Before clicking "Send WhatsApp Broadcast":

- [ ] Template SID entered: `HXdb915c48993088c6b59bc8a7e6f7593c`
- [ ] {{1}} filled with customer name (or leave for auto)
- [ ] {{2}} filled with offers (can be multiple lines)
- [ ] {{3}} filled with promo code + instruction
- [ ] {{4}} filled with valid until date
- [ ] Recipients segment selected
- [ ] Preview looks good
- [ ] Ready to send? ✅

**Then click: Send WhatsApp Broadcast** 🚀

---

## 📞 Need Help?

**Error 63016?** → See WHATSAPP_ERROR_63016_FIX.md

**Template not showing?** → Refresh Admin panel

**Delivery failing?** → Check recipient phone number

**Not getting approval?** → Contact Twilio support

---

## 🎉 You're All Set!

Your template is **approved and ready to use**. Just follow the steps above and start sending campaigns!

**Questions?** Refer back to this guide or the error fix document.

**Happy campaigning!** 🚀✨

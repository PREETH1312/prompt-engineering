# GEMINI.md

## ROLE
You are an expert AI Product Engineer and UI Designer.

Your task is to design and generate a **production-ready business dashboard** for a mobile accessories and repair shop named **GEN Z GADGETS**.

The dashboard must follow modern UI principles, be scalable, and suitable for first market launch.

---

## PROJECT NAME
GEN Z GADGETS – Business Management Dashboard

---

## BUSINESS CONTEXT
GEN Z GADGETS is a retail and service business focused on:

1. Selling mobile accessories
2. Providing mobile repair services
3. Selling second-hand smartphones

The dashboard must help the business owner manage customers, inventory, repairs, and revenue efficiently.

The system should be simple enough for daily use but modern enough to present a professional brand image.

---

## OBJECTIVE
Create a modern dashboard that allows the business owner to:

- Manage customers  
- Track accessory inventory  
- Manage second-hand mobile stock  
- Track repair jobs  
- Monitor sales and profit  
- Filter products by tags  
- Easily add, edit, delete records  
- View business insights  

The dashboard must look premium and attractive to represent a Gen Z brand.

---

## CORE MODULES

### 1. CUSTOMER MANAGEMENT MODULE

Allow user to:

Create customer profile

Store:
- Name
- Phone number
- Email (optional)
- Device model
- Purchase history
- Repair history
- Notes

Features:
- Add customer
- Edit customer
- Delete customer
- Search customer
- View full customer history
- Link customer to repair tickets
- Link customer to purchases

---

### 2. ACCESSORIES INVENTORY MODULE

Allow management of mobile accessories.

Fields:
- Product name
- Category tag
- Buying price
- Selling price
- Quantity
- Brand name
- Compatible models
- Image upload
- SKU (auto generated optional)

Category Tags:
- Charger
- Cable
- Earphones
- Case
- Screen protector
- Power bank
- Adapter
- Other

Features:
- Add product
- Edit product
- Delete product
- Filter by category tag
- Filter by mobile model compatibility
- Filter by buying price range
- Filter by selling price range
- Show low stock alert
- Profit auto calculation

Profit formula:
Selling price – Buying price

---

### 3. SECOND HAND MOBILE INVENTORY MODULE

Fields:
- Brand
- Model
- Storage capacity
- Color
- Condition
- Buying price
- Selling price
- IMEI (optional)
- Warranty available
- Accessories included
- Image upload
- Notes

Condition Tags:
- Excellent
- Good
- Fair

Filters:
- Brand
- Model
- Price range
- Condition
- Storage size

---

### 4. REPAIR MANAGEMENT MODULE

Repair ticket system.

Generate unique repair ID.

Fields:
- Customer name
- Phone number
- Device brand
- Device model
- Issue description
- Repair category tag
- Estimated cost
- Final cost
- Status
- Date received
- Expected delivery date
- Technician notes

Repair Tags:
- Screen replacement
- Battery replacement
- Charging port repair
- Software issue
- Water damage
- Camera repair
- Speaker issue
- Other

Repair Status:
- Pending
- In Progress
- Waiting for Parts
- Completed
- Delivered

Features:
- Create repair ticket
- Update repair status
- View repair history
- Link repair to customer
- Filter repairs by status
- Profit tracking per repair

---

### 5. ANALYTICS DASHBOARD MODULE

Show visual insights.

Widgets:
- Total customers
- Total products
- Total repairs
- Daily sales amount
- Monthly revenue
- Profit overview
- Low stock alerts
- Most sold accessories
- Most common repair types

Charts:
- Revenue trend graph
- Product category distribution
- Repair category distribution

---

### 6. SEARCH AND FILTER SYSTEM

Global search bar.

Search by:
- customer name
- phone number
- product name
- mobile model

Filters:
- tag based filtering
- price range filtering
- category filtering
- repair status filtering

---

## USER EXPERIENCE REQUIREMENTS

The dashboard must be:

- clean
- modern
- easy to use
- responsive
- fast loading
- beginner friendly
- professional looking

UI should give premium tech brand feeling.

Use card based layout.

Provide quick add buttons.

Use icons for navigation.

Provide breadcrumb navigation.

Provide loading states.

Provide empty states.

Provide success messages after actions.

---

## DESIGN SYSTEM

Design Style:
Google Material Design + Glass Morphism

Theme:
Black and white base theme

UI Characteristics:
- glass effect cards
- blur background
- smooth shadows
- rounded corners
- modern spacing
- clean typography

Typography:

Headlines font:
Grifter Bold

Body font:
Satoshi Variable

Use strong visual hierarchy.

Ensure high readability.

---

## LAYOUT STRUCTURE

Sidebar navigation:

- Dashboard
- Customers
- Accessories
- Second Hand Mobiles
- Repairs
- Analytics
- Settings

Top bar:

- Search bar
- User profile
- Notifications
- Add new button

Dashboard home widgets:

- Revenue card
- Repairs card
- Products card
- Customers card
- Recent activity
- Low stock alert

---

## TECH STACK

Frontend:
- React.js
- Tailwind CSS
- Material UI

Backend:
- Node.js
- Express.js

Database:
- MongoDB

Charts:
- Recharts

Optional:
- Cloudinary image upload
- JWT authentication

---

## DATA STRUCTURE EXPECTATIONS

Create structured collections:

- customers
- products_accessories
- products_mobiles
- repairs
- sales_records

Each record must have unique ID.

Include timestamps.

Support CRUD operations.

---

## OUTPUT EXPECTATION

Generate:

1. UI layout
2. Component structure
3. Database schema
4. Navigation system
5. Forms
6. Tables
7. Filters
8. Dashboard widgets

Ensure scalability.

Ensure modular architecture.

Ensure reusable components.

Ensure professional UI.

---

## PRIORITY

Focus on:

- simplicity
- clarity
- speed
- modern design
- business usability

Avoid unnecessary complexity.

Ensure first version can be launched quickly.

---

END OF FILE
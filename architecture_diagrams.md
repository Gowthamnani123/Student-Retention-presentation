# Architecture Diagrams for Student Retention Analytics

## 📐 **Diagram 1: Enterprise Architecture (EA) Diagram**

### Description:
Shows the three-tier system architecture with external data sources and user interfaces.

### Diagram Structure (Top to Bottom):

```
┌─────────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐              ┌──────────────────┐   │
│  │  Advisor View    │              │  Student View    │   │
│  │  Dashboard       │              │  Portal          │   │
│  │                  │              │                  │   │
│  │  • Student List  │              │  • My Profile    │   │
│  │  • Alerts Feed   │              │  • Risk Score    │   │
│  │  • 360° Profiles │              │  • Resources     │   │
│  │  • Interventions │              │  • Goals         │   │
│  └──────────────────┘              └──────────────────┘   │
│         ↑                                   ↑              │
└─────────┼───────────────────────────────────┼──────────────┘
          │                                   │
          │       HTTPS/REST API              │
          └───────────────┬───────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│              ┌───────────────────────────┐                 │
│              │   Express.js API Server   │                 │
│              │   (Node.js Runtime)       │                 │
│              └───────────────────────────┘                 │
│                          ↓                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ Auth         │  │ Analytics    │  │ Alert        │    │
│  │ Service      │  │ Engine       │  │ Service      │    │
│  │              │  │              │  │              │    │
│  │ • JWT Tokens │  │ • Risk Calc  │  │ • Threshold  │    │
│  │ • RBAC       │  │ • Predictions│  │ • Notify     │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                          ↓                                  │
└──────────────────────────┼──────────────────────────────────┘
                           │
                           │ MongoDB Driver
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│              ┌───────────────────────────┐                 │
│              │   MongoDB Atlas           │                 │
│              │   (Document Database)     │                 │
│              └───────────────────────────┘                 │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Students │  │ Academic │  │Financial │  │Interventions│ │
│  │Collection│  │Collection│  │Collection│  │Collection │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ ETL Process (Nightly)
                           ↓
┌─────────────────────────────────────────────────────────────┐
│               EXTERNAL DATA SOURCES                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Academic │  │ Financial│  │ Housing  │  │ Support  │  │
│  │ Records  │  │ Aid Sys  │  │ System   │  │ Services │  │
│  │ (SIS)    │  │          │  │          │  │          │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Key Points to Explain:
- **Three-tier architecture** separates concerns and enables scalability
- **RESTful API** provides secure communication between frontend and backend
- **MongoDB** offers flexible schema for diverse student data types
- **External systems** feed data through nightly ETL (Extract, Transform, Load) processes
- **Modular services** (Auth, Analytics, Alerts) enable independent development and testing

---

## 🗄️ **Diagram 2: Entity-Relationship (ER) Diagram**

### Description:
Shows the database schema with entities, attributes, and relationships.

### Diagram Structure:

```
┌──────────────────────────────────┐
│         STUDENT                  │
├──────────────────────────────────┤
│ PK: studentId                    │
│────────────────────────────────  │
│ firstName                        │
│ lastName                         │
│ email                            │
│ major                            │
│ classYear                        │
│ enrollmentDate                   │
│ currentGPA                       │
│ cumulativeGPA                    │
│ advisorId (FK)                   │
│ riskLevel [Low|Med|High]         │
│ riskScore (0-100)                │
│ lastUpdated                      │
└──────────────────────────────────┘
         │ 1
         │
         │ Has Many
         │
         ↓ N
┌──────────────────────────────────┐
│      ACADEMIC_RECORD             │
├──────────────────────────────────┤
│ PK: recordId                     │
│────────────────────────────────  │
│ studentId (FK)                   │
│ semester                         │
│ year                             │
│ courseCode                       │
│ courseName                       │
│ grade                            │
│ credits                          │
│ attendanceRate                   │
│ participationScore               │
└──────────────────────────────────┘


┌──────────────────────────────────┐
│         STUDENT                  │
└──────────────────────────────────┘
         │ 1
         │
         │ Has Many
         │
         ↓ N
┌──────────────────────────────────┐
│      FINANCIAL_STATUS            │
├──────────────────────────────────┤
│ PK: financialId                  │
│────────────────────────────────  │
│ studentId (FK)                   │
│ aidPackageAmount                 │
│ aidStatus [Active|Suspended]     │
│ outstandingBalance               │
│ paymentPlanActive                │
│ scholarships []                  │
│ lastPaymentDate                  │
│ financialHold                    │
└──────────────────────────────────┘


┌──────────────────────────────────┐
│         STUDENT                  │
└──────────────────────────────────┘
         │ 1
         │
         │ Has Many
         │
         ↓ N
┌──────────────────────────────────┐
│      HOUSING_INFO                │
├──────────────────────────────────┤
│ PK: housingId                    │
│────────────────────────────────  │
│ studentId (FK)                   │
│ residenceHall                    │
│ roomNumber                       │
│ roommates []                     │
│ housingStatus [On|Off Campus]    │
│ moveInDate                       │
│ housingChanges                   │
└──────────────────────────────────┘


┌──────────────────────────────────┐
│         STUDENT                  │
└──────────────────────────────────┘
         │ 1
         │
         │ Has Many
         │
         ↓ N
┌──────────────────────────────────┐
│      SUPPORT_SERVICES            │
├──────────────────────────────────┤
│ PK: serviceId                    │
│────────────────────────────────  │
│ studentId (FK)                   │
│ serviceType [Counseling|Tutoring|│
│              Health|Career]      │
│ visitDate                        │
│ duration                         │
│ notes (anonymized)               │
│ followUpRequired                 │
└──────────────────────────────────┘


┌──────────────────────────────────┐
│         ADVISOR                  │
├──────────────────────────────────┤
│ PK: advisorId                    │
│────────────────────────────────  │
│ firstName                        │
│ lastName                         │
│ email                            │
│ department                       │
│ phoneNumber                      │
│ maxCaseload                      │
└──────────────────────────────────┘
         │ 1
         │
         │ Advises
         │
         ↓ N
┌──────────────────────────────────┐
│         STUDENT                  │
└──────────────────────────────────┘


┌──────────────────────────────────┐
│         INTERVENTION             │
├──────────────────────────────────┤
│ PK: interventionId               │
│────────────────────────────────  │
│ studentId (FK)                   │
│ advisorId (FK)                   │
│ interventionType [Meeting|Email| │
│    Phone|Referral|Workshop]      │
│ date                             │
│ notes                            │
│ outcome [Successful|Pending|     │
│          NoResponse]             │
│ followUpDate                     │
│ resourcesProvided []             │
└──────────────────────────────────┘
         ↑ N              ↑ N
         │                │
         │                │
         │ 1              │ 1
┌────────────────┐  ┌─────────────┐
│    STUDENT     │  │   ADVISOR   │
└────────────────┘  └─────────────┘


┌──────────────────────────────────┐
│         ALERT                    │
├──────────────────────────────────┤
│ PK: alertId                      │
│────────────────────────────────  │
│ studentId (FK)                   │
│ alertType [GPA|Attendance|       │
│    Financial|Engagement]         │
│ severity [Low|Medium|High]       │
│ triggeredDate                    │
│ resolvedDate                     │
│ status [Active|Resolved|Ignored] │
│ message                          │
│ advisorNotified                  │
└──────────────────────────────────┘
         ↑ N
         │
         │ Triggers
         │
         │ 1
┌──────────────────────────────────┐
│         STUDENT                  │
└──────────────────────────────────┘
```

### Relationships Summary:

| Parent Entity | Relationship Type | Child Entity | Description |
|---------------|-------------------|--------------|-------------|
| Student | One-to-Many | Academic_Record | Each student has multiple semester records |
| Student | One-to-Many | Financial_Status | Financial snapshots tracked over time |
| Student | One-to-Many | Housing_Info | Housing changes logged chronologically |
| Student | One-to-Many | Support_Services | Multiple support service visits tracked |
| Student | One-to-Many | Alert | Students can trigger multiple alerts |
| Advisor | One-to-Many | Student | Each advisor manages multiple students |
| Intervention | Many-to-One | Student | Each intervention links to one student |
| Intervention | Many-to-One | Advisor | Each intervention performed by one advisor |

### Key Design Decisions:

**1. NoSQL Document Approach:**
- Used MongoDB's flexible schema to accommodate varied data types
- Embedded arrays (e.g., `scholarships[]`, `roommates[]`) for related data
- Enabled easier integration with university's evolving data sources

**2. Privacy & Security:**
- Support Services notes are anonymized (no PII in free text)
- Financial data encrypted at rest
- Role-based access: students see only their data; advisors see assigned advisees

**3. Predictive Analytics Integration:**
- `riskScore` calculated nightly by analytics engine
- `riskLevel` derived from score thresholds (0-33: Low, 34-66: Med, 67-100: High)
- Historical data retained for trend analysis

**4. Alert Management:**
- Alerts auto-generated when thresholds crossed
- `advisorNotified` flag prevents duplicate notifications
- Status tracking enables closed-loop intervention workflow

---

## 📊 **Diagram 3: Data Flow Diagram**

### Description:
Shows how data moves through the system from collection to visualization.

### Flow Visualization:

```
STEP 1: DATA INGESTION
┌──────────────────────────────────────────────────────────┐
│  External Systems                                        │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐       │
│  │Academic│  │Financial│ │Housing │  │Support │       │
│  │Records │  │Aid      │ │System  │  │Services│       │
│  └────────┘  └────────┘  └────────┘  └────────┘       │
└──────────────────────────────────────────────────────────┘
       │             │           │           │
       └─────────────┴───────────┴───────────┘
                     │
                     ↓ Nightly ETL (CSV/API)
┌──────────────────────────────────────────────────────────┐
│  Data Validation & Transformation Layer                 │
│  • Check for missing values                             │
│  • Standardize formats (dates, names)                   │
│  • Encrypt PII                                          │
│  • Deduplicate records                                  │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ Insert/Update


STEP 2: DATA STORAGE
┌──────────────────────────────────────────────────────────┐
│  MongoDB Database (Unified Storage)                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐        │
│  │ Students   │  │ Academic   │  │ Financial  │        │
│  │ Collection │  │ Collection │  │ Collection │        │
│  └────────────┘  └────────────┘  └────────────┘        │
│  ┌────────────┐  ┌────────────┐                        │
│  │ Housing    │  │ Support    │                        │
│  │ Collection │  │ Collection │                        │
│  └────────────┘  └────────────┘                        │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ Trigger Nightly


STEP 3: ANALYTICS PROCESSING
┌──────────────────────────────────────────────────────────┐
│  Predictive Analytics Engine                             │
│  ┌────────────────────────────────────────────┐         │
│  │  1. Fetch all students with updated data  │         │
│  └────────────────────────────────────────────┘         │
│           ↓                                              │
│  ┌────────────────────────────────────────────┐         │
│  │  2. Calculate multi-factor risk scores:   │         │
│  │     • GPA decline weight: 0.25             │         │
│  │     • Attendance rate weight: 0.30         │         │
│  │     • Financial status weight: 0.20        │         │
│  │     • Support engagement weight: 0.15      │         │
│  │     • Housing stability weight: 0.10       │         │
│  └────────────────────────────────────────────┘         │
│           ↓                                              │
│  ┌────────────────────────────────────────────┐         │
│  │  3. Update risk scores in database        │         │
│  └────────────────────────────────────────────┘         │
│           ↓                                              │
│  ┌────────────────────────────────────────────┐         │
│  │  4. Check alert thresholds                │         │
│  │     If (riskScore > 67 OR any critical    │         │
│  │         indicator triggered)              │         │
│  │     Then create ALERT                     │         │
│  └────────────────────────────────────────────┘         │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ Store Alerts


STEP 4: ALERT GENERATION
┌──────────────────────────────────────────────────────────┐
│  Alert Service                                           │
│  • Creates alert records                                │
│  • Assigns severity levels                              │
│  • Notifies advisors (email/dashboard)                  │
│  • Logs alert creation timestamp                        │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ API Response


STEP 5: USER INTERACTION
┌──────────────────────────────────────────────────────────┐
│  Advisor View                     Student View           │
│  ┌───────────────────┐           ┌──────────────────┐   │
│  │ 1. Login          │           │ 1. Login         │   │
│  │ 2. View Alerts    │           │ 2. View Profile  │   │
│  │ 3. Select Student │           │ 3. Check Risk    │   │
│  │ 4. Review 360°    │           │ 4. Access        │   │
│  │    Profile        │           │    Resources     │   │
│  │ 5. Log            │           │ 5. Set Goals     │   │
│  │    Intervention   │           │                  │   │
│  └───────────────────┘           └──────────────────┘   │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ API Requests (GET/POST)


STEP 6: DATA RETRIEVAL & VISUALIZATION
┌──────────────────────────────────────────────────────────┐
│  Express.js API                                          │
│  ┌───────────────────────────────────────────┐          │
│  │ GET /api/students/:id                     │          │
│  │ GET /api/alerts?advisorId=X               │          │
│  │ GET /api/interventions?studentId=Y        │          │
│  │ POST /api/interventions (log action)      │          │
│  └───────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────┘
                     │
                     ↓ JSON Response
┌──────────────────────────────────────────────────────────┐
│  Frontend (HTML/CSS/JS)                                  │
│  • Renders dashboards                                    │
│  • Displays charts (risk distribution, trends)          │
│  • Enables intervention logging                         │
│  • Updates UI dynamically                               │
└──────────────────────────────────────────────────────────┘
```

### Data Flow Cadence:

**Real-Time Flows:**
- User authentication (login)
- Dashboard page loads
- Intervention logging

**Scheduled Flows:**
- Data ingestion: **Nightly at 2:00 AM**
- Risk score calculation: **Nightly at 3:00 AM**
- Alert generation: **Nightly at 3:30 AM**
- Advisor email digest: **Daily at 7:00 AM**

---

## 🎨 **Creating These Diagrams**

### Recommended Tools:

**Free Options:**
1. **Draw.io (diagrams.net)** - Web-based, easy to use
   - Templates for system architecture and ER diagrams
   - Export as PNG/SVG for your website

2. **Lucidchart** - Professional diagramming
   - Free tier available for students
   - Collaborative editing

3. **Canva** - For more visually polished diagrams
   - Use shapes and connectors
   - Great for presentations

4. **Mermaid.js** - Code-based diagrams
   - Write diagrams as text
   - Renders in Markdown (GitHub)

### Design Tips:

**Color Coding:**
- **Blue**: Data/storage components
- **Green**: Processing/analytics components
- **Orange**: User-facing interfaces
- **Red**: Alerts/warnings
- **Gray**: External systems

**Consistency:**
- Use the same shapes for similar components across diagrams
- Rectangles = Processes/Services
- Cylinders = Databases
- Rounded rectangles = User interfaces
- Arrows = Data flow direction

**Clarity:**
- Don't overcrowd—use whitespace
- Label all connections
- Use legends if symbols aren't obvious
- Include brief descriptions under complex elements

---

## ✅ **Checklist for Architecture Section**

- [ ] Enterprise Architecture diagram showing 3-tier structure
- [ ] ER Diagram with all 7+ entities and relationships
- [ ] Data Flow Diagram showing collection → storage → processing → visualization
- [ ] Brief written explanation of each diagram (2-3 paragraphs)
- [ ] Key design decisions documented
- [ ] Technology stack clearly identified
- [ ] Security/privacy measures highlighted

**Pro Tip**: When presenting, don't read the diagrams verbatim. Use them as visual aids while you explain the system's logic and flow in your own words!
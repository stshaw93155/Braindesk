# BrainDesk AI - Product Requirements Document (PRD)

## Overview

BrainDesk AI is a multi-tenant AI-powered customer support platform for Discord communities.

Businesses install a Discord bot into their server, train it on company knowledge, and allow customers to ask questions directly inside Discord.

The AI acts as a support employee that understands:

* Company information
* Products and services
* Pricing
* Documentation
* Policies
* FAQs
* Troubleshooting guides

The system uses Retrieval-Augmented Generation (RAG) and Claude API to provide accurate answers while minimizing AI costs.

---

# Product Goals

Build a SaaS platform where businesses can:

1. Add a Discord bot to their server.
2. Connect company knowledge.
3. Train an AI support agent.
4. Answer customer questions automatically.
5. Escalate unresolved issues to support tickets.
6. Manage everything through a web dashboard.

---

# Core Features

## Discord Bot

The Discord bot is the primary customer-facing interface.

Features:

* Slash commands
* AI-powered answers
* Support tickets
* Knowledge retrieval
* Multi-server support
* Support channel configuration
* Thread creation
* Mention mode

---

## Dashboard

The dashboard is the business-facing interface.

Features:

* Discord OAuth Login
* Server Management
* Knowledge Base Management
* Website Training
* Documentation Training
* PDF Uploads
* FAQ Management
* Ticket Management
* Analytics
* Subscription Management

---

# Architecture

## Monorepo Structure

```text
braindesk-ai/

├── apps/
│
├── dashboard/
│   ├── Next.js App
│   ├── Landing Page
│   ├── Dashboard
│   ├── API Routes
│   └── Discord OAuth
│
├── bot/
│   ├── Discord.js Bot
│   ├── Slash Commands
│   ├── Ticket System
│   └── AI Responses
│
├── packages/
│
├── database/
│   ├── Prisma Schema
│   └── Database Client
│
├── ai/
│   ├── Claude Integration
│   ├── Embeddings
│   └── Retrieval Logic
│
├── crawler/
│   ├── Website Scraper
│   ├── Document Parser
│   └── Chunking Logic
│
├── shared/
│   ├── Types
│   ├── Utilities
│   └── Constants
│
├── turbo.json
└── package.json
```

---

# Technology Stack

## Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* shadcn/ui

## Backend

* Next.js API Routes

## Bot

* Discord.js v14

## Database

* PostgreSQL
* Neon

## ORM

* Prisma

## Vector Search

* pgvector

## AI

* Anthropic Claude API

## Authentication

* Discord OAuth

## Storage

* Cloudflare R2

## Deployment

### Dashboard

Platform: Vercel

Directory:

```text
apps/dashboard
```

### Bot

Platform: Railway

Directory:

```text
apps/bot
```

### Database

Platform: Neon

---

# Multi-Tenant System

Every Discord server is a separate tenant.

Each tenant has:

* Guild ID
* Company Name
* Knowledge Base
* Documents
* Tickets
* Settings
* Analytics
* Subscription

Data isolation is mandatory.

Every query must filter using:

```ts
guildId
```

No tenant data may be accessible from another tenant.

---

# User Flow

## Business Owner

### Step 1

Visit website.

### Step 2

Click:

Add To Discord

### Step 3

Discord OAuth screen opens.

### Step 4

Select server.

### Step 5

Bot joins server.

### Step 6

Run:

```bash
/setup
```

### Step 7

Bot sends setup link.

### Step 8

Owner logs into dashboard.

### Step 9

Connects knowledge sources.

### Step 10

Training begins.

### Step 11

AI becomes available.

---

# Dashboard Features

## Authentication

Login with Discord.

No email/password authentication.

---

## Server Management

Show all servers where:

* User owns server
  OR
* User has Administrator permissions

Allow selecting active workspace.

---

# Knowledge Base

## Website Training

Admin enters:

```text
https://company.com
```

System must:

* Crawl pages
* Extract text
* Remove navigation
* Remove duplicate content
* Chunk content
* Generate embeddings
* Store vectors

---

## Documentation Training

Admin enters:

```text
https://docs.company.com
```

System crawls documentation pages.

---

## File Upload

Supported:

* PDF
* DOCX
* TXT
* Markdown

Extract text and generate embeddings.

---

## FAQ Manager

Admins can manually add:

Question

Answer

Store in database and vector search.

---

# AI System

## Knowledge Retrieval Pipeline

User asks question.

### Step 1

Identify Guild ID.

### Step 2

Load tenant workspace.

### Step 3

Search pgvector.

### Step 4

Retrieve relevant content.

### Step 5

Calculate confidence score.

---

## High Confidence

Return answer directly.

No Claude call.

---

## Medium Confidence

Send:

* User Question
* Retrieved Context
* Company Information

to Claude.

Claude generates response.

---

## Low Confidence

Offer support ticket.

---

# Claude Rules

Claude API is a required system component.

Environment Variable:

```env
ANTHROPIC_API_KEY=
```

Claude must:

* Use retrieved context
* Act as support representative
* Stay within company knowledge
* Never invent information

If answer is unavailable:

```text
I don't have enough information to answer accurately.

Would you like me to create a support ticket?
```

---

# Discord Commands

## /setup

Initialize workspace.

---

## /status

Show:

* Training Status
* Indexed Pages
* Uploaded Files

---

## /train

Train knowledge base.

---

## /retrain

Re-index knowledge.

---

## /ask

Ask question manually.

---

## /ticket

Create support ticket.

---

## /help

Show command list.

---

# Support Channels

Admins select support channels.

Example:

```text
#support
```

Bot only responds in approved channels.

---

## Mention Mode

Optional setting.

Bot responds only when tagged.

Example:

```text
@BrainDeskAI How do refunds work?
```

---

# Ticket System

When confidence is low:

Offer:

Create Ticket

---

## Ticket Creation

Create Discord thread.

Store:

* Ticket ID
* Guild ID
* User ID
* Status
* Messages
* Priority

---

## Staff Workflow

Staff resolves issue.

Bot asks:

```text
Add this answer to knowledge base?
```

Admin clicks:

Approve

System:

* Creates FAQ
* Generates embeddings
* Updates vector database

---

# Database Models

## User

* id
* discordId
* username
* avatar

## Server

* id
* guildId
* name
* ownerId

## KnowledgeSource

* id
* serverId
* type
* sourceUrl

## Document

* id
* serverId
* filename
* content

## Embedding

* id
* serverId
* vector
* metadata

## Ticket

* id
* serverId
* userId
* status

## Conversation

* id
* ticketId
* message

## Subscription

* id
* serverId
* plan

---

# Environment Variables

```env
DATABASE_URL=

DIRECT_URL=

DISCORD_TOKEN=

DISCORD_CLIENT_ID=

DISCORD_CLIENT_SECRET=

ANTHROPIC_API_KEY=

NEXTAUTH_SECRET=

NEXTAUTH_URL=

R2_ACCOUNT_ID=

R2_ACCESS_KEY_ID=

R2_SECRET_ACCESS_KEY=

R2_BUCKET=
```

---

# Success Criteria

The system is considered complete when:

* Bot can be installed in any Discord server.
* Dashboard supports Discord login.
* Websites can be trained.
* PDFs can be uploaded.
* Knowledge can be searched.
* Claude generates contextual answers.
* Support tickets work.
* Multiple businesses can use the platform simultaneously.
* Deployment works on Vercel + Railway + Neon without modification.

---
name: database-skill
description: Design and manage databases including table creation, schema design, and migrations. Use when structuring or maintaining application data.
---

# Database Skill – Tables, Migrations & Schema Design

## Instructions
Design **scalable, efficient, and maintainable database structures** using best practices.

## 1. Schema Design
- Design normalized and well-structured schemas
- Choose correct data types for each column
- Define primary keys and unique constraints
- Establish clear relationships (one-to-one, one-to-many, many-to-many)
- Avoid redundant data where possible

## 2. Table Creation
- Create tables with meaningful naming conventions
- Use indexes for frequently queried columns
- Define foreign keys with proper constraints
- Apply default values and nullability rules
- Ensure data integrity at the database level

## 3. Migrations
- Write **reversible migrations** (up & down)
- Version control database changes
- Avoid destructive migrations in production
- Keep migrations small and incremental
- Ensure migrations are safe for existing data

## 4. Performance & Optimization
- Add indexes for search and join operations
- Optimize table structure for query patterns
- Avoid over-indexing
- Use transactions for critical operations

## 5. Security & Reliability
- Enforce constraints instead of relying only on application logic
- Prevent data inconsistency with foreign keys
- Handle cascading rules carefully
- Plan backups and rollback strategies

## 6. Best Practices
- Keep schema changes documented
- Use consistent naming conventions
- Separate migration logic from business logic
- Design with future scalability in mind

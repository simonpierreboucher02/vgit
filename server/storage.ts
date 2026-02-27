import { db } from "./db.js";
import { eq, desc } from "drizzle-orm";
import {
  users,
  projects,
  projectFiles,
  messages,
  conversationSessions,
  requestLogs,
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type ProjectFile,
  type InsertProjectFile,
  type Message,
  type InsertMessage,
  type ConversationSession,
  type InsertConversationSession,
  type RequestLog,
  type InsertRequestLog,
} from "../shared/schema-sqlite.js";

export const storage = {
  // Users
  async getUserByToken(token: string): Promise<User | undefined> {
    const result = db.select().from(users).where(eq(users.token, token)).get();
    return result;
  },

  async getUserById(id: number): Promise<User | undefined> {
    return db.select().from(users).where(eq(users.id, id)).get();
  },

  async createUser(data: InsertUser): Promise<User> {
    const result = db.insert(users).values(data).returning().get();
    return result;
  },

  async updateUserLastLogin(id: number): Promise<void> {
    db.update(users)
      .set({ lastLoginAt: new Date().toISOString() })
      .where(eq(users.id, id))
      .run();
  },

  // Projects
  async getProject(id: number): Promise<Project | undefined> {
    return db.select().from(projects).where(eq(projects.id, id)).get();
  },

  async getProjectsByUser(userId: number): Promise<Project[]> {
    return db
      .select()
      .from(projects)
      .where(eq(projects.userId, userId))
      .orderBy(desc(projects.createdAt))
      .all();
  },

  async createProject(data: InsertProject): Promise<Project> {
    return db.insert(projects).values(data).returning().get();
  },

  async updateProject(id: number, data: Partial<InsertProject>): Promise<void> {
    db.update(projects)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(projects.id, id))
      .run();
  },

  async deleteProject(id: number): Promise<void> {
    db.delete(projectFiles).where(eq(projectFiles.projectId, id)).run();
    db.delete(projects).where(eq(projects.id, id)).run();
  },

  // Project Files
  async getProjectFiles(projectId: number): Promise<ProjectFile[]> {
    return db
      .select()
      .from(projectFiles)
      .where(eq(projectFiles.projectId, projectId))
      .all();
  },

  async createProjectFile(data: InsertProjectFile): Promise<ProjectFile> {
    return db.insert(projectFiles).values(data).returning().get();
  },

  async deleteProjectFile(id: number): Promise<void> {
    db.delete(projectFiles).where(eq(projectFiles.id, id)).run();
  },

  // Messages
  async getMessagesBySession(sessionId: number): Promise<Message[]> {
    return db
      .select()
      .from(messages)
      .where(eq(messages.sessionId, sessionId))
      .orderBy(messages.createdAt)
      .all();
  },

  async createMessage(data: InsertMessage): Promise<Message> {
    return db.insert(messages).values(data).returning().get();
  },

  // Conversation Sessions
  async getSession(id: number): Promise<ConversationSession | undefined> {
    return db.select().from(conversationSessions).where(eq(conversationSessions.id, id)).get();
  },

  async getSessionsByUser(userId: number): Promise<ConversationSession[]> {
    return db
      .select()
      .from(conversationSessions)
      .where(eq(conversationSessions.userId, userId))
      .orderBy(desc(conversationSessions.createdAt))
      .all();
  },

  async createSession(data: InsertConversationSession): Promise<ConversationSession> {
    return db.insert(conversationSessions).values(data).returning().get();
  },

  async updateSession(id: number, data: Partial<InsertConversationSession>): Promise<void> {
    db.update(conversationSessions)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(conversationSessions.id, id))
      .run();
  },

  // Request Logs
  async createRequestLog(data: InsertRequestLog): Promise<RequestLog> {
    return db.insert(requestLogs).values(data).returning().get();
  },

  async getRequestLogs(limit = 100): Promise<RequestLog[]> {
    return db.select().from(requestLogs).orderBy(desc(requestLogs.createdAt)).limit(limit).all();
  },
};

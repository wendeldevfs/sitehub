import { z } from "zod/v4";

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

const IdParam = z.object({
  id: z.coerce.number().int().positive(),
});

const nullableString = z.string().nullable();

// ---------------------------------------------------------------------------
// health
// ---------------------------------------------------------------------------

export const HealthCheckResponse = z.object({
  status: z.string(),
});

// ---------------------------------------------------------------------------
// auth
// ---------------------------------------------------------------------------

export const LoginBody = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const LoginResponse = z.object({
  token: z.string(),
  username: z.string(),
});

// ---------------------------------------------------------------------------
// projects
// ---------------------------------------------------------------------------

const ProjectShape = z.object({
  id: z.number().int(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  image: nullableString.optional(),
  technologies: z.array(z.string()),
  link: nullableString.optional(),
  featured: z.boolean(),
  order: z.number().int(),
  createdAt: z.string(),
});

const ProjectInputShape = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  image: nullableString.optional(),
  technologies: z.array(z.string()),
  link: nullableString.optional(),
  featured: z.boolean().optional(),
  order: z.number().int().optional(),
});

export const ListProjectsResponse = z.array(ProjectShape);
export const GetProjectParams = IdParam;
export const GetProjectResponse = ProjectShape;
export const CreateProjectBody = ProjectInputShape;
export const CreateProjectResponse = ProjectShape;
export const UpdateProjectParams = IdParam;
export const UpdateProjectBody = ProjectInputShape.partial();
export const UpdateProjectResponse = ProjectShape;
export const DeleteProjectParams = IdParam;

// ---------------------------------------------------------------------------
// services
// ---------------------------------------------------------------------------

const ServiceShape = z.object({
  id: z.number().int(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
  order: z.number().int(),
});

const ServiceInputShape = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
  order: z.number().int().optional(),
});

export const ListServicesResponse = z.array(ServiceShape);
export const CreateServiceBody = ServiceInputShape;
export const CreateServiceResponse = ServiceShape;
export const UpdateServiceParams = IdParam;
export const UpdateServiceBody = ServiceInputShape.partial();
export const UpdateServiceResponse = ServiceShape;
export const DeleteServiceParams = IdParam;

// ---------------------------------------------------------------------------
// messages
// ---------------------------------------------------------------------------

const MessageShape = z.object({
  id: z.number().int(),
  name: z.string(),
  email: z.string(),
  subject: nullableString.optional(),
  message: z.string(),
  project: nullableString.optional(),
  read: z.boolean(),
  createdAt: z.string(),
});

const MessageInputShape = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(1),
  project: z.string().optional(),
});

export const ListMessagesResponse = z.array(MessageShape);
export const SendMessageBody = MessageInputShape;
export const SendMessageResponse = MessageShape;
export const GetMessageParams = IdParam;
export const GetMessageResponse = MessageShape;
export const DeleteMessageParams = IdParam;
export const MarkMessageReadParams = IdParam;
export const MarkMessageReadResponse = MessageShape;

// ---------------------------------------------------------------------------
// settings
// ---------------------------------------------------------------------------

const SettingsShape = z.object({
  id: z.number().int(),
  email: nullableString.optional(),
  github: nullableString.optional(),
  instagram: nullableString.optional(),
  linkedin: nullableString.optional(),
  discord: nullableString.optional(),
  whatsapp: nullableString.optional(),
  logo: nullableString.optional(),
  seoTitle: nullableString.optional(),
  seoDescription: nullableString.optional(),
});

const SettingsInputShape = z.object({
  email: z.string().optional(),
  github: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  discord: z.string().optional(),
  whatsapp: z.string().optional(),
  logo: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const GetSettingsResponse = SettingsShape;
export const UpdateSettingsBody = SettingsInputShape;
export const UpdateSettingsResponse = SettingsShape;

// ---------------------------------------------------------------------------
// hero
// ---------------------------------------------------------------------------

const HeroShape = z.object({
  id: z.number().int(),
  title: z.string(),
  subtitle: z.string(),
  cta1Text: z.string(),
  cta2Text: z.string(),
});

const HeroInputShape = z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  cta1Text: z.string().optional(),
  cta2Text: z.string().optional(),
});

export const GetHeroResponse = HeroShape;
export const UpdateHeroBody = HeroInputShape;
export const UpdateHeroResponse = HeroShape;

// ---------------------------------------------------------------------------
// about
// ---------------------------------------------------------------------------

const StatShape = z.object({
  label: z.string(),
  value: z.string(),
});

const AboutShape = z.object({
  id: z.number().int(),
  bio: z.string(),
  stats: z.array(StatShape),
});

const AboutInputShape = z.object({
  bio: z.string().optional(),
  stats: z.array(StatShape).optional(),
});

export const GetAboutResponse = AboutShape;
export const UpdateAboutBody = AboutInputShape;
export const UpdateAboutResponse = AboutShape;

// ---------------------------------------------------------------------------
// dashboard
// ---------------------------------------------------------------------------

export const GetDashboardResponse = z.object({
  totalProjects: z.number().int(),
  totalMessages: z.number().int(),
  unreadMessages: z.number().int(),
  totalServices: z.number().int(),
});

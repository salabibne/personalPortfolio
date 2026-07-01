import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { z } from 'zod';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

// Models
const AboutMeSchema = new mongoose.Schema({
  name: String,
  githubRepo: String,
  linkedIn: String,
  whatsApp: String,
  telegram: String,
  email: String,
  education: String,
  skills: [
    {
      category: String,
      items: [String],
    },
  ],
  image: String,

});
const AboutMe = mongoose.model('AboutMe', AboutMeSchema);

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  tags: [String],
  technologies: [String],
  repoLink: String,
  liveLink: String,
  projectImage: String,
});
const Project = mongoose.model('Project', ProjectSchema);

const ExperienceSchema = new mongoose.Schema({
  role: String,
  company: String,
  date: String,
  description: String,
  color: String,
});
const Experience = mongoose.model('Experience', ExperienceSchema);

const CertificationSchema = new mongoose.Schema({
  name: String,
  org: String,
  date: String,
});
const Certification = mongoose.model('Certification', CertificationSchema);

const CaseStudySchema = new mongoose.Schema({
  title: String,
  description: String,
  tags: [String],
  image: String,
  date: String,
});
const CaseStudy = mongoose.model('CaseStudy', CaseStudySchema);

const ServiceSchema = new mongoose.Schema({
  name: String,
  description: String,
  tags: [String],
});
const Service = mongoose.model('Service', ServiceSchema);

const TestimonialSchema = new mongoose.Schema({
  clientName: String,
  designation: String,
  companyName: String,
  feedback: String,
  rating: Number,
  clientImage: String,
});
const Testimonial = mongoose.model('Testimonial', TestimonialSchema);


const IndustrySchema = new mongoose.Schema({
  name: String,
  desc: String,
  icon: String,
});
const Industry = mongoose.model('Industry', IndustrySchema);

// Admin Setup / Auth middleware
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_do_not_use_in_prod';

// DTOs (Zod)
const contactFormDto = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(1, "Message is required"),
});

const projectDto = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  tags: z.array(z.string()),
  technologies: z.array(z.string()),
  repoLink: z.string().optional(),
  liveLink: z.string().optional(),
  projectImage: z.string().optional(),

});

const aboutMeDto = z.object({
  name: z.string().min(1, 'Name is required'),
  githubRepo: z.string().optional(),
  linkedIn: z.string().optional(),
  whatsApp: z.string().optional(),
  telegram: z.string().optional(),
  email: z.string().email('Invalid email').optional(),
  education: z.string().optional(),
  skills: z.array(z.object({
    category: z.string().min(1, 'Category is required'),
    items: z.array(z.string()),
  })).optional(),
  image: z.string().optional(),
});

const experienceDto = z.object({
  role: z.string().min(1, 'Role is required'),
  company: z.string().min(1, 'Company is required'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(1, 'Description is required'),
  color: z.string().min(1, 'Color is required'),
});

const certificationDto = z.object({
  name: z.string().min(1, 'Name is required'),
  org: z.string().min(1, 'Organization is required'),
  date: z.string().min(1, 'Date is required'),
});

const caseStudyDto = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  tags: z.array(z.string()),
  image: z.string().optional(),
  date: z.string().min(1, 'Date is required'),
});

const industryDto = z.object({
  name: z.string().min(1, 'Name is required'),
  desc: z.string().min(1, 'Description is required'),
  icon: z.string().min(1, 'Icon is required'),
});

const testimonialDto = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.string().min(1, 'Role is required'),
  rating: z.number().int().min(1).max(5),
  feedback: z.string().min(1, 'Feedback is required'),
});

// Auth Middleware
const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

type CrudRouteConfig = {
  basePath: string;
  entityName: string;
  model: mongoose.Model<any>;
  dto: z.ZodTypeAny;
};

const registerCrudRoutes = (app: express.Express, { basePath, entityName, model, dto }: CrudRouteConfig) => {
  app.get(basePath, async (req, res) => {
    try {
      const records = await model.find();
      return res.json(records);
    } catch (error) {
      return res.status(500).json({ error: `Failed to fetch ${entityName.toLowerCase()} records` });
    }
  });

  app.get(`${basePath}/:id`, async (req, res) => {
    try {
      const record = await model.findById(req.params.id);
      if (!record) return res.status(404).json({ error: `${entityName} not found` });
      return res.json(record);
    } catch (error) {
      return res.status(500).json({ error: `Failed to fetch ${entityName.toLowerCase()}` });
    }
  });

  app.post(basePath, authMiddleware, async (req, res) => {
    try {
      const validatedData = dto.parse(req.body);
      const newRecord = new model(validatedData);
      await newRecord.save();
      return res.status(201).json(newRecord);
    } catch (error: any) {
      if (error instanceof z.ZodError) return res.status(400).json({ error: (error as any).errors });
      return res.status(500).json({ error: `Failed to create ${entityName.toLowerCase()}` });
    }
  });

  app.put(`${basePath}/:id`, authMiddleware, async (req, res) => {
    try {
      const validatedData = dto.parse(req.body);
      const updatedRecord = await model.findByIdAndUpdate(req.params.id, validatedData, { new: true });
      if (!updatedRecord) return res.status(404).json({ error: `${entityName} not found` });
      return res.json(updatedRecord);
    } catch (error: any) {
      if (error instanceof z.ZodError) return res.status(400).json({ error: (error as any).errors });
      return res.status(500).json({ error: `Failed to update ${entityName.toLowerCase()}` });
    }
  });

  app.delete(`${basePath}/:id`, authMiddleware, async (req, res) => {
    try {
      const deletedRecord = await model.findByIdAndDelete(req.params.id);
      if (!deletedRecord) return res.status(404).json({ error: `${entityName} not found` });
      return res.json({ message: `${entityName} deleted successfully` });
    } catch (error) {
      return res.status(500).json({ error: `Failed to delete ${entityName.toLowerCase()}` });
    }
  });
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // DB Connect
  const MONGODB_URI = process.env.MONGODB_URI;
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("Connected to MongoDB");
    } catch (error) {
      console.error("MongoDB connection error:", error);
    }
  } else {
    console.warn("MONGODB_URI environment variable not defined. Proceeding without Database connection.");
  }

  app.use(express.json());

  // Rate Limiter for Contact Form
  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, // Limit each IP to 5 contact form requests per windowMs
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests from this IP, please try again after 15 minutes' }
  });

  // ========== API Routes ==========

  // --- Auth Route ---
  app.post('/api/auth/login', (req, res) => {
    // Basic mock authentication for demonstration.
    // In production, verify user credentials against a Users collection.
    const { username, password } = req.body;
    console.log(`Login attempt: ${username}`);
    // Hardcoded check for demo purposes
    if (username === 'admin' && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign({ username, role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token });
    }
    return res.status(401).json({ error: 'Invalid credentials' });
  });

  // --- Contact Route ---
  app.post('/api/contact', contactLimiter, async (req, res) => {
    try {
      const validatedData = contactFormDto.parse(req.body);
      
      // NodeMailer connection
      const SMTP_HOST = process.env.SMTP_HOST;
      const SMTP_PORT = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
      const SMTP_USER = process.env.SMTP_USER;
      const SMTP_PASS = process.env.SMTP_PASS;

      if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: SMTP_PORT,
          secure: SMTP_PORT === 465,
          auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact Form" <${SMTP_USER}>`,
          to: process.env.CONTACT_EMAIL || SMTP_USER,
          subject: `New message from ${validatedData.name}`,
          text: `Name: ${validatedData.name}\nEmail: ${validatedData.email}\n\nMessage:\n${validatedData.message}`,
        });
        
        return res.json({ success: true, message: 'Message sent successfully via email' });
      } else {
        // Fallback: log if no email set
        console.log("Contact Form Submission:", validatedData);
        // Could also save to a 'Messages' MongoDB collection here
        return res.json({ success: true, message: 'Message received (logged via fallback)' });
      }

    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: (error as any).errors });
      }
      console.error(error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  });

  // --- Projects CRUD (Admin Protected) ---
  
  // Public GET
  app.get('/api/projects', async (req, res) => {
    try {
      const projects = await Project.find();
      return res.json(projects);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch projects' });
    }
  });
  
  app.get('/api/projects/:id', async (req, res) => {
    try {
      const project = await Project.findById(req.params.id);
      if (!project) return res.status(404).json({ error: 'Project not found' });
      return res.json(project);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch project' });
    }
  });

  // Protected POST, PUT, DELETE
  app.post('/api/projects', authMiddleware, async (req, res) => {
    try {
      const validatedData = projectDto.parse(req.body);
      const newProject = new Project(validatedData);
      await newProject.save();
      return res.status(201).json(newProject);
    } catch (error: any) {
      if (error instanceof z.ZodError) return res.status(400).json({ error: (error as any).errors });
      return res.status(500).json({ error: 'Failed to create project' });
    }
  });

  app.put('/api/projects/:id', authMiddleware, async (req, res) => {
    try {
      const validatedData = projectDto.parse(req.body);
      const updatedProject = await Project.findByIdAndUpdate(req.params.id, validatedData, { new: true });
      if (!updatedProject) return res.status(404).json({ error: 'Project not found' });
      return res.json(updatedProject);
    } catch (error: any) {
      if (error instanceof z.ZodError) return res.status(400).json({ error: (error as any).errors });
      return res.status(500).json({ error: 'Failed to update project' });
    }
  });

  app.delete('/api/projects/:id', authMiddleware, async (req, res) => {
    try {
      const deletedProject = await Project.findByIdAndDelete(req.params.id);
      if (!deletedProject) return res.status(404).json({ error: 'Project not found' });
      return res.json({ message: 'Project deleted successfully' });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete project' });
    }
  });

  registerCrudRoutes(app, {
    basePath: '/api/about-me',
    entityName: 'About me',
    model: AboutMe,
    dto: aboutMeDto,
  });

  registerCrudRoutes(app, {
    basePath: '/api/experience',
    entityName: 'Experience',
    model: Experience,
    dto: experienceDto,
  });

  registerCrudRoutes(app, {
    basePath: '/api/certifications',
    entityName: 'Certification',
    model: Certification,
    dto: certificationDto,
  });

  registerCrudRoutes(app, {
    basePath: '/api/case-studies',
    entityName: 'Case study',
    model: CaseStudy,
    dto: caseStudyDto,
  });

  registerCrudRoutes(app, {
    basePath: '/api/industries',
    entityName: 'Industry',
    model: Industry,
    dto: industryDto,
  });

  registerCrudRoutes(app, {
    basePath: '/api/testimonials',
    entityName: 'Testimonial',
    model: Testimonial,
    dto: testimonialDto,
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Express 5 signature wildcard is *all; Express v4 uses *; 
    // We have "express": "^4.21.2" installed.
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

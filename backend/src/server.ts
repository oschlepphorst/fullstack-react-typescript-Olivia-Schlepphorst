import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

interface Issue {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'resolved';
  severity: 1 | 2 | 3;
}

// In-memory data
let issues: Issue[] = [
  { id: 1, title: 'Broken Shaft', description: 'Shaft failed QA', status: 'open', severity: 1 },
  { id: 2, title: 'Overheating Motor', description: 'Motor overheats after extended use', status: 'open', severity: 2 },
  { id: 3, title: 'Misaligned Gears', description: 'Alignment is off by 2mm', status: 'resolved', severity: 3 },
];

// GET all issues
app.get('/api/issues', (req: Request, res: Response) => {
  issues.sort((a, b) => b.severity - a.severity); // Sort by severity (3 highest)
  res.json(issues);
});

// PUT to update an issue (currently just status)
app.put('/api/issues/:id', (req: Request, res: Response) => {
  const issueId = parseInt(req.params.id, 10);
  const { status } = req.body;

  const issueIndex = issues.findIndex((i) => i.id === issueId);
  if (issueIndex === -1) {
    return res.status(404).json({ error: 'Issue not found' });
  }

  if (status) {
    issues[issueIndex].status = status;
  }

  // Return the updated issue
  return res.json(issues[issueIndex]);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Express server listening at http://localhost:${PORT}`);
});
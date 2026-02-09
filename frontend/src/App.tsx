import React, { useEffect, useState } from 'react';

interface Issue {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'resolved';
}

function App() {

  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/issues')
      .then((res) => res.json())
      .then((data) => {
        setIssues(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleToggleStatus = async (issueId: number) => {
    try {
      const updatedIssue = await fetch(`/api/issues/${issueId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'resolved' })
      }).then((res) => res.json());

      setIssues((prev) =>
        prev.map((issue) => (issue.id === updatedIssue.id ? updatedIssue : issue))
      );
    } catch (error) {
      console.error('Error updating issue:', error);
    }
  };

  if (loading) {
    return <div>Loading issues...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Axion Issue Management</h1>
      <ul>
        {issues.map((issue) => (
          <li key={issue.id} style={{ marginBottom: '8px' }}>
            <strong>{issue.title}</strong> — {issue.description}
            <div>Status: {issue.status}</div>
            {issue.status === 'open' && (
              <button onClick={() => handleToggleStatus(issue.id)}>
                Mark Resolved
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
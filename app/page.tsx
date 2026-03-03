'use client';

import { useState } from "react";
import NoteList from "@/components/note/NoteList";
import NoteForm from "@/components/note/NoteForm";
import { Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Note } from "@/types/note";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "First Note",
      content: "This is the content of the first note.",
      tags: ["work", "personal"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Second Note",
      content: "This is the content of the second note. ",
      tags: ["ideas"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleNew = () => {
    setEditingNote(null);
    setIsFormOpen(true);
  };

  const handleSave = (title: string, content: string, tags: string[]) => {
    const now = new Date().toISOString();

    if (editingNote) {
      // ----------------- EDIT MODE -----------------
      setNotes(prev =>
        prev.map(n =>
          n.id === editingNote.id
            ? { ...n, title, content, tags, updatedAt: now }
            : n
        )
      );
    } else {
      // ----------------- CREATE MODE -----------------
      const newNote: Note = {
        id: crypto.randomUUID(),
        title,
        content,
        tags,
        createdAt: now,
        updatedAt: now,
      };
      setNotes(prev => [newNote, ...prev]);
    }

    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
   
    if (!confirm("Bạn có chắc muốn xóa ghi chú này?")) return;
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16">
        <div className="flex justify-between w-full mb-6">
          <h3 className="text-3xl font-bold">Notes</h3>
          <Button onClick={handleNew} size="sm" className="gap-1.5">
            <Plus size={16} /> Add
          </Button>
        </div>

        <div className="w-full space-y-8">
          <NoteList
            notes={notes}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        <NoteForm
          open={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingNote(null);
          }}
          onSave={handleSave}
          note={editingNote}
          key={editingNote?.id || 'new'}
        />
      </main>
    </div>
  );
}
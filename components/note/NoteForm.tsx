import { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Note } from "@/types/note";
import { Textarea } from "../ui/textarea";
import { X, Plus } from "lucide-react";

interface NoteFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (title: string, content: string, tags: string[]) => void;
  note?: Note | null;
}
export default function NoteForm({ open, onClose, onSave, note }: NoteFormProps) {
    const [title, setTitle] = useState(note?.title || '');
    const [content, setContent] = useState(note?.content || '');
    const [tags, setTags] = useState<string[]>(note?.tags || []);
    const [tagInput, setTagInput] = useState('');
    const handleSave = () => {
        onSave(title, content, tags);
        setTitle('');
        setContent('');
        setTags([]);
        setTagInput('');
    }
    const addTag = () => {
        if (tagInput.trim() !== '' && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    }
    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    }
    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && tagInput.trim() !== '') {
            e.preventDefault();
            addTag();
        }
    }
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-lg z-50 bg-amber-50">
                <DialogHeader>  
                    <DialogTitle className="font-heading text-xl">
                        {note ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
                    </DialogTitle>
                </DialogHeader>

            <div className="space-y-4">
            <Input
                placeholder="Tiêu đề..."
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="text-base font-medium"
            />

            <Textarea
                placeholder="Nội dung ghi chú..."
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={6}
                className="resize-none"
            />

            <div>
                <label className="mb-1.5 block text-sm font-medium text-muted-foreground">Tags</label>
                <div className="flex gap-2">
                    <Input
                        placeholder="Nhập tag..."
                        value={tagInput}
                        onChange={e => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        className="flex-1"
                    />
                    <Button type="button" size="icon" variant="secondary" onClick={addTag}>
                        <Plus size={16} />
                    </Button>
                </div>

                {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                    {tags.map(tag => (
                    <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-tag px-2.5 py-0.5 text-xs font-medium text-tag-foreground"
                    >
                        {tag}
                        <button onClick={() => removeTag(tag)} className="rounded-full hover:text-destructive">
                        <X size={12} />
                        </button>
                    </span>
                    ))}
                </div>
                )}
            </div>
                <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={onClose}>Huỷ</Button>
                    <Button onClick={handleSave}>Lưu</Button>
                </div>
            </div>
            </DialogContent>
        </Dialog>
    );
}

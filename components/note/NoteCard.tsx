import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Trash } from "lucide-react";
import { Note } from "@/types/note";


interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  
    return (
        <Card onClick={() => onEdit(note)} className="max-w-[300px] w-full">
            <CardHeader className="relative">
                {note.title}
               <div onClick={(e) => {
                        e.stopPropagation();          
                        onDelete(note.id);
                        }} className="absolute right-2 top-2 flex gap-2">
                    <Trash className="w-4 h-4 cursor-pointer"/>
               </div>
            </CardHeader>
            <CardContent className="line-clamp-2">
               {note.content}
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-1">
                    {note.tags.map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-200 px-2 py-1 rounded">
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="mt-2 flex flex-col">
                   <span> Created at: {new Date(note.createdAt).toLocaleString()}</span> 
                    {note.updatedAt && <span className="">Updated at: {new Date(note.updatedAt).toLocaleString()}</span>}
                </div>
            </CardFooter>
        </Card>
    );
}
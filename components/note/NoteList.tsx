import { useState } from "react";
import { Input } from "../ui/input";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "../ui/select";
import NoteCard from "./NoteCard";
import { Note } from "@/types/note";

interface NoteListProps {
    notes: Note[];
    onEdit: (note: Note) => void;
    onDelete: (id: string) => void;
}

export default function NoteList({ notes, onDelete, onEdit }: NoteListProps) {
    const [searchInput, setSearchInput] = useState("");
    const [sortOrder, setSortOrder] = useState<string>("titleAsc");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    
    return (
        <div className="space-y-5">
            <div className=" flex flex-col md:flex-row md:items-center md:gap-4">
                <div className=" relative flex items-center ">
                    <Input
                        type="search"
                        placeholder="Search notes..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="w-50 pl-9 md:pl-10 pr-3 h-9 md:h-10 rounded-full bg-muted/50 border-muted"
                    />
                </div>
                <div className="flex gap-2 mt-3 md:mt-0">
                    <div className="flex items-center space-x-1">
                        <label htmlFor="dateFrom" className="text-sm">
                            From:
                        </label>
                        <Input
                            id="dateFrom"
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            className="h-9"
                        />
                    </div>
                    <div className="flex items-center space-x-1">
                        <label htmlFor="dateTo" className="text-sm">
                            To:
                        </label>
                        <Input
                            id="dateTo"
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            className="h-9"
                        />
                    </div>
                    <div className="flex items-center space-x-1">
                        <label htmlFor="sort" className="text-sm">
                            Sort:
                        </label>
                        <Select
                            value={sortOrder}
                            onValueChange={(val: string) => setSortOrder(val)}
                        >
                            <SelectTrigger id="sort" className="w-25">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="titleAsc">Title ↑</SelectItem>
                                <SelectItem value="titleDesc">Title ↓</SelectItem>
                                <SelectItem value="dateAsc">Date ↑</SelectItem>
                                <SelectItem value="dateDesc">Date ↓</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
            <div className="flex gap-4">
                {notes.map((note) => (
                    <NoteCard key={note.id}  note={note} onDelete={onDelete} onEdit={onEdit} />
                ))}
            </div>
        </div>
    );
}

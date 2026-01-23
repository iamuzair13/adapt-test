"use client";
import React from "react";
import { Button } from "../ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "../ui/pagination";
import {
  DropdownMenuTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";

export type Question = {
  _id: string;
  question: string;
  choices: { choice: string; isCorrect: boolean }[];
  subject?: string;
  difficulty?: string;
  updatedAt: string;
  createdAt: string;
  explanation?: string;
};

const AdminQuestionsContext = React.createContext<{
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  selectedQuestion: string | null;
  setSelectedQuestion: React.Dispatch<React.SetStateAction<string | null>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  subjectFilter: string;
  setSubjectFilter: React.Dispatch<React.SetStateAction<string>>;
  filteredQuestions: Question[];
  pages: number;
  subjects: string[];
}>({
  page: 1,
  setPage: () => {},
  pageSize: 20,
  setPageSize: () => {},
  selectedQuestion: "",
  setSelectedQuestion: () => {},
  searchQuery: "",
  setSearchQuery: () => {},
  subjectFilter: "all",
  setSubjectFilter: () => {},
  filteredQuestions: [],
  pages: 1,
  subjects: [],
});

export const AdminQuestions = ({
  children,
  questions,
}: {
  children: React.ReactNode;
  questions: Question[];
}) => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [selectedQuestion, setSelectedQuestion] = React.useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [subjectFilter, setSubjectFilter] = React.useState("all");
  const filteredQuestions = questions?.filter((question: Question) => {
    const isInSubject =
      subjectFilter === "all" ||
      question.subject?.toLowerCase() === subjectFilter.toLowerCase();
    const isInSearch =
      question.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      question.choices.some((choice) =>
        choice.choice.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return isInSubject && isInSearch;
  });

  const pages = Math.ceil(filteredQuestions.length / pageSize);
  const subjects = Array.from(
    new Set(questions?.map((q: Question) => q.subject))
  ).filter((a) => a !== undefined);

  return (
    <AdminQuestionsContext.Provider
      value={{
        page,
        setPage,
        pageSize,
        setPageSize,
        selectedQuestion,
        setSelectedQuestion,
        searchQuery,
        setSearchQuery,
        subjectFilter,
        setSubjectFilter,
        filteredQuestions,
        pages,
        subjects,
      }}
    >
      {children}
    </AdminQuestionsContext.Provider>
  );
};

const useAdminQuestions = () => {
  const context = React.useContext(AdminQuestionsContext);
  if (!context)
    throw new Error("useAdminQuestions must be used within an AdminQuestions");

  return context;
};

export const QuestionsList = () => {
  const {
    pageSize,
    filteredQuestions,
    page,
    setSelectedQuestion,
    selectedQuestion,
  } = useAdminQuestions();

  const [toEdit, setToEdit] = React.useState<Question | null>(null);
  const [toDelete, setToDelete] = React.useState<Question | null>(null);

  return (
    <div className="rounded-md border w-full">
      {toEdit !== null && (
        <EditQuestion q={toEdit} onClose={() => setToEdit(null)} />
      )}

      {toDelete !== null && (
        <DeleteQuestion q={toDelete} onClose={() => setToDelete(null)} />
      )}

      <div>
        {filteredQuestions
          ?.slice(pageSize * (page - 1), pageSize * page)
          ?.map((question: Question) => (
            <div
              key={question._id}
              onClick={() => setSelectedQuestion(question._id)}
              className={`cursor-pointer p-3 border-b last:border-none ${
                selectedQuestion === question._id ? "bg-gray-100" : ""
              }`}
            >
              <div className="flex flex-row items-start">
                <p className="font-medium text-sm flex-1">
                  {question.question}
                </p>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontalIcon className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setToEdit(question)}>
                      Edit question
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setToDelete(question)}
                      className="text-red-600"
                    >
                      Delete question
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {selectedQuestion === question._id && (
                <div>
                  <ul className="text-sm p-4 py-2 list-disc">
                    {question.choices.map((choice, index) => (
                      <li
                        key={index}
                        className={` ${
                          choice.isCorrect
                            ? "text-blue-600 font-medium border-b border-blue-500 w-fit"
                            : "text-gray-600"
                        }`}
                      >
                        {choice.choice}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export const QuestionsPagination = () => {
  const { page, setPage, pages, pageSize, setPageSize } = useAdminQuestions();
  const siblingsCount = 1;

  const getPageNumbers = () => {
    const pageNumbers = [];

    // Always add first page
    pageNumbers.push(1);

    // Calculate range around current page
    const leftSibling = Math.max(2, page - siblingsCount);
    const rightSibling = Math.min(pages - 1, page + siblingsCount);

    // Add ellipsis after first page if needed
    if (leftSibling > 2) {
      pageNumbers.push("ellipsis-left");
    }

    // Add pages around current page
    for (let i = leftSibling; i <= rightSibling; i++) {
      if (i !== 1 && i !== pages) {
        pageNumbers.push(i);
      }
    }

    // Add ellipsis before last page if needed
    if (rightSibling < pages - 1) {
      pageNumbers.push("ellipsis-right");
    }

    // Always add last page if more than 1 page
    if (pages > 1) {
      pageNumbers.push(pages);
    }

    return pageNumbers;
  };

  return (
    <div className="flex flex-row items-center justify-between">
      <Pagination className="flex justify-start">
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="outline"
              className="border"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
          </PaginationItem>

          {getPageNumbers().map((pageNumber, index) =>
            typeof pageNumber === "number" ? (
              <PaginationItem key={index}>
                <Button
                  variant="outline"
                  size="icon"
                  className={`border ${
                    page === pageNumber ? "border-black bg-muted" : ""
                  }`}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </Button>
              </PaginationItem>
            ) : (
              <PaginationItem key={pageNumber}>
                <PaginationEllipsis />
              </PaginationItem>
            )
          )}

          <PaginationItem>
            <Button
              variant="outline"
              className="border"
              disabled={page === pages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <div className="flex flex-row items-center gap-2">
        <Select
          defaultValue={pageSize.toString()}
          onValueChange={(v) => {
            setPageSize(+v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue placeholder="Questions per page" />
          </SelectTrigger>
          <SelectContent align="end" className="w-[80px]">
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
            <SelectItem value="100">100</SelectItem>
          </SelectContent>
        </Select>

        <p className="text-xs font-medium">
          Questions
          <br /> per page
        </p>
      </div>
    </div>
  );
};

export const QuestionsFilters = () => {
  const {
    searchQuery,
    setSearchQuery,
    subjectFilter,
    setSubjectFilter,
    subjects,
  } = useAdminQuestions();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between">
      <div className="flex w-full sm:w-auto items-center gap-2">
        <div className="relative w-full sm:w-[300px]">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search questions..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={subjectFilter} onValueChange={setSubjectFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {subjects?.map((subject, index) => (
              <SelectItem key={index} value={subject as string}>
                {subject as string}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <SlidersHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">More filters</span>
        </Button>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="h-9">
          <DownloadIcon className="mr-2 h-4 w-4" />
          Export
        </Button>
        <AddQuestion />
      </div>
    </div>
  );
};

const AddQuestion = () => {
  const [question, setQuestion] = React.useState("");
  const [choices, setChoices] = React.useState([
    { choice: "", isCorrect: false },
    { choice: "", isCorrect: false },
    { choice: "", isCorrect: false },
    { choice: "", isCorrect: false },
  ]);

  const [subject, setSubject] = React.useState("");
  const [explanation, setExplanation] = React.useState("");

  const { subjects } = useAdminQuestions();
  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...choices];
    newChoices[index].choice = value;
    setChoices(newChoices);
  };
  const handleCorrectChange = (index: number) => {
    const newChoices = [...choices];
    newChoices[index].isCorrect = !newChoices[index].isCorrect;
    newChoices.forEach((choice, i) => {
      if (i !== index) choice.isCorrect = false;
    });
    setChoices(newChoices);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      question,
      choices,
      subject: subject,
      explanation,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="default">
          <PlusIcon />
          Add Question
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Question</DialogTitle>
          <DialogDescription>
            Add a new question to the question bank.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-2 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="question" className="text-right">
              Question
            </Label>
            <Input
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="col-span-3"
            />
          </div>

          {choices.map((choice, index) => (
            <div key={index} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={`choice-${index}`} className="text-right">
                Choice {index + 1}
              </Label>
              <div className="flex flex-row gap-1 col-span-3 items-center">
                <Checkbox
                  checked={choice.isCorrect}
                  onCheckedChange={() => handleCorrectChange(index)}
                />
                <Input
                  id={`choice-${index}`}
                  value={choice.choice}
                  onChange={(e) => handleChoiceChange(index, e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          ))}

          <div className="grid grid-cols-4 items-center gap-4 mt-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            <Select value={subject} onValueChange={setSubject} defaultValue="">
              <SelectTrigger className="col-span-3 w-full">
                <SelectValue placeholder="Select subject" />
              </SelectTrigger>
              <SelectContent align="end" className="w-full">
                {subjects?.map((subject, index) => (
                  <SelectItem key={index} value={subject as string}>
                    {subject as string}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="difficulty" className="text-right">
              Difficulty
            </Label>
            <Select
              value={difficulty}
              onValueChange={setDifficulty}
              defaultValue="easy"
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent align="end" className="w-[180px]">
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div> */}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="explanation" className="text-right">
              Explanation
            </Label>
            <Input
              id="explanation"
              placeholder="Enter explanation for the correct answer"
              className="col-span-3"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
            />
          </div>
        </form>
        <DialogFooter>
          <Button type="submit" form="add-question-form">
            Add Question
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface EditQuestionProps {
  q: Question;
  onClose: () => void;
}

const EditQuestion: React.FC<EditQuestionProps> = ({ q, onClose }) => {
  const [question, setQuestion] = React.useState(q.question);
  const [choices, setChoices] = React.useState(q.choices);
  const [subject, setSubject] = React.useState(q.subject);
  const [explanation, setExplanation] = React.useState("");

  const { subjects } = useAdminQuestions();
  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...choices];
    newChoices[index].choice = value;
    setChoices(newChoices);
  };
  const handleCorrectChange = (index: number) => {
    const newChoices = [...choices];
    newChoices[index].isCorrect = !newChoices[index].isCorrect;
    newChoices.forEach((choice, i) => {
      if (i !== index) choice.isCorrect = false;
    });
    setChoices(newChoices);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      question,
      choices,
      subject,
      explanation,
    });
  };

  return (
    <Dialog open={q !== null} onOpenChange={(q) => !q && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Edit Question</DialogTitle>
          <DialogDescription>
            Edit the question in the question bank.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-2 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="question" className="text-right">
              Question
            </Label>
            <Input
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="col-span-3"
            />
          </div>

          {choices.map((choice, index) => (
            <div key={index} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={`choice-${index}`} className="text-right">
                Choice {index + 1}
              </Label>
              <div className="flex flex-row gap-1 col-span-3 items-center">
                <Checkbox
                  checked={choice.isCorrect}
                  onCheckedChange={() => handleCorrectChange(index)}
                />
                <Input
                  id={`choice-${index}`}
                  value={choice.choice}
                  onChange={(e) => handleChoiceChange(index, e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          ))}

          <div className="grid grid-cols-4 items-center gap-4 mt-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            <Select value={subject} onValueChange={setSubject} defaultValue="">
              <SelectTrigger className="col-span-3 w-full">
                <SelectValue placeholder="Select subject" />
              </SelectTrigger>
              <SelectContent align="end" className="w-full">
                {subjects?.map((subject, index) => (
                  <SelectItem key={index} value={subject as string}>
                    {subject as string}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="difficulty" className="text-right">
              Difficulty
            </Label>
            <Select
              value={difficulty}
              onValueChange={setDifficulty}
              defaultValue="easy"
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent align="end" className="w-[180px]">
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div> */}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="explanation" className="text-right">
              Explanation
            </Label>
            <Input
              id="explanation"
              placeholder="Enter explanation for the correct answer"
              className="col-span-3"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
            />
          </div>
        </form>
        <DialogFooter>
          <Button type="submit" form="add-question-form">
            Update Question
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface DeleteQuestionProps {
  q: Question;
  onClose: () => void;
}

const DeleteQuestion: React.FC<DeleteQuestionProps> = ({ q, onClose }) => {
  return (
    <Dialog open={q !== null} onOpenChange={(q) => !q && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Delete Question</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this question? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <p className="text-sm text-muted-foreground border p-2 rounded-md bg-muted">
          <span className="font-medium">Question:</span> {q.question}
        </p>

        <DialogFooter>
          <Button type="submit" variant="destructive" form="add-question-form">
            Delete Question
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

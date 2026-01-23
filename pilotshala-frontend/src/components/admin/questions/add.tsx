/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { PermissionButton } from "@/components/ui/permission-button";
import { PlusIcon, XIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAdminQuestions } from "./context";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  addQuestionApi,
  getBooksApi,
  getSubjectsApi,
  getTopicsApi,
} from "@/apis/question";
import { toast } from "sonner";
import { HTMLEditor } from "@/components/html-editor";
import { SelectImage } from "../blogs";
import Image from "next/image";
export const AddQuestion = () => {
  const [show, setShow] = React.useState(false);

  const [question, setQuestion] = React.useState("");
  const [choices, setChoices] = React.useState([
    { choice: "", isCorrect: false },
    { choice: "", isCorrect: false },
  ]);

  const [subject, setSubject] = React.useState("");
  const [book, setBook] = React.useState("");
  const [topic, setTopic] = React.useState("");
  const [explanation, setExplanation] = React.useState("");
  const [image, setImage] = React.useState<string | null>(null);

  const [showNewBook, setShowNewBook] = React.useState(false);
  const [showNewTopic, setShowNewTopic] = React.useState(false);
  const [showNewSubject, setShowNewSubject] = React.useState(false);

  const [showImageSelector, setShowImageSelector] = React.useState(false);

  const { query } = useAdminQuestions();

  const subjects = useQuery({
    queryKey: ["subjects"],
    queryFn: () => getSubjectsApi(),
    retry: 0,
    refetchOnWindowFocus: false,
  });

  const books = useQuery({
    queryKey: ["books", subject],
    queryFn: () => getBooksApi({ subject }),
  });

  const topics = useQuery({
    queryKey: ["topics", subject, book],
    queryFn: () =>
      getTopicsApi({ subject, book: book?.trim?.length ? book : "others" }),
  });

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

  const reset = () => {
    setQuestion("");
    setChoices([
      { choice: "", isCorrect: false },
      { choice: "", isCorrect: false },
    ]);
    setSubject("");
    setExplanation("");
  };

  const addQuestion = useMutation({
    mutationFn: addQuestionApi,
    onSuccess: () => {
      toast.success("Question added successfully");
      query.refetch();
      subjects.refetch();
      books.refetch();
      topics.refetch();

      reset();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // check if question is filled
    if (question.trim() === "") {
      toast.error("Please fill the question");
      return;
    }
    const choicesFilled = choices.filter(
      (choice) => choice.choice.trim() !== ""
    );
    // check if at least 2 choices are filled
    if (choicesFilled.length < 2) {
      toast.error("Please fill at least two choices");
      return;
    }
    // check if there is at least one correct answer
    if (!choicesFilled.some((choice) => choice.isCorrect)) {
      toast.error("Please select at least one correct answer");
      return;
    }
    // check if subject is selected
    if (subject.trim() === "") {
      toast.error("Please select a subject");
      return;
    }
    addQuestion.mutate({
      formData: {
        question,
        choices: choicesFilled,
        subject,
        topic,
        book,
        explanation,
        image,
      },
    });
  };

  return (
    <Dialog
      open={show}
      onOpenChange={(v) => {
        if (!v) {
          setShow(false);
          reset();
        }
      }}
    >
      <PermissionButton 
        permission="create" 
        section="questions"
        onClick={() => setShow(true)} 
        variant="default"
      >
        <PlusIcon />
        Add Question
      </PermissionButton>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Question</DialogTitle>
          <DialogDescription>
            Add a new question to the question bank.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 py-4">
          <div className="grid grid-cols-4 items-center gap-4 mt-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            {showNewSubject ? (
              <div className="relative col-span-3">
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter subject name"
                />
                <XIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer size-4"
                  onClick={() => {
                    setShowNewSubject(false);
                    setSubject("");
                  }}
                />
              </div>
            ) : (
              <Select
                value={subject}
                onValueChange={(v) => {
                  if (v === "__new__") setShowNewSubject(true);
                  else setSubject(v);
                }}
                defaultValue=""
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent align="end" className="w-full">
                  {subjects?.data?.map((subject: string, index: number) => (
                    <SelectItem key={index} value={subject as string}>
                      {subject as string}
                    </SelectItem>
                  ))}
                  <SelectItem value={"__new__"}>
                    {">> "}Add New Subject
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="book" className="text-right">
              Book
            </Label>
            {showNewBook ? (
              <div className="relative col-span-3">
                <Input
                  id="book"
                  value={book}
                  onChange={(e) => setBook(e.target.value)}
                  placeholder="Enter book name"
                />
                <XIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer size-4"
                  onClick={() => {
                    setShowNewBook(false);
                    setBook("");
                  }}
                />
              </div>
            ) : (
              <Select
                value={book}
                onValueChange={(v) => {
                  if (v === "__new__") setShowNewBook(true);
                  else setBook(v);
                }}
                defaultValue=""
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select book" />
                </SelectTrigger>
                <SelectContent align="end" className="w-full">
                  {books?.data?.map((subject: string, index: number) => (
                    <SelectItem key={index} value={subject as string}>
                      {subject as string}
                    </SelectItem>
                  ))}
                  <SelectItem value={"__new__"}>{">> "}Add New Book</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="topic" className="text-right">
              Topic
            </Label>
            {showNewTopic ? (
              <div className="relative col-span-3">
                <Input
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter topic name"
                />
                <XIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer size-4"
                  onClick={() => {
                    setShowNewTopic(false);
                    setTopic("");
                  }}
                />
              </div>
            ) : (
              <Select
                value={topic}
                onValueChange={(v) => {
                  if (v === "__new__") setShowNewTopic(true);
                  else setTopic(v);
                }}
                defaultValue=""
              >
                <SelectTrigger className="col-span-3 w-full">
                  <SelectValue placeholder="Select topic" />
                </SelectTrigger>
                <SelectContent align="end" className="w-full">
                  {topics?.data?.map((subject: string, index: number) => (
                    <SelectItem key={index} value={subject as string}>
                      {subject as string}
                    </SelectItem>
                  ))}
                  <SelectItem value={"__new__"}>
                    {">> "}Add New Topic
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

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

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="question" className="text-right">
              Question Image
            </Label>
            <SelectImage
              open={showImageSelector}
              onClose={() => setShowImageSelector(false)}
              onSelect={(image) => {
                setImage(image.url);
                setShowImageSelector(false);
              }}
            />
            {image ? (
              <div className="relative w-full aspect-video col-span-3 border rounded-lg">
                <Image
                  className="w-full h-full absolute inset-0 object-contain"
                  src={image}
                  alt="Question"
                  width={1000}
                  height={1000}
                />

                <div className="absolute bottom-2 right-2 flex flex-row gap-2">
                  <Button
                    className="h-7 px-3"
                    onClick={() => setShowImageSelector(true)}
                  >
                    Change
                  </Button>
                  <Button
                    onClick={() => setImage(null)}
                    className="h-7 px-3"
                    variant="destructive"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <Button onClick={() => setShowImageSelector(true)}>
                Add Image
              </Button>
            )}
          </div>

          {choices.map((choice, index) => (
            <div key={index} className="grid grid-cols-4 items-center gap-4">
              <div className="translate-y-1">
                <Label htmlFor={`choice-${index}`} className="text-right">
                  Choice {index + 1}
                </Label>
                <button
                  onClick={() => {
                    setChoices((p) => p.filter((_, i) => i !== index));
                  }}
                  className="text-red-500 font-medium text-xs font-mono cursor-pointer -translate-y-1.5"
                >
                  Remove
                </button>
              </div>
              <div className="flex flex-row gap-2 col-span-3 items-center">
                <Input
                  id={`choice-${index}`}
                  value={choice.choice}
                  onChange={(e) => handleChoiceChange(index, e.target.value)}
                  className="flex-1"
                />
                <Checkbox
                  checked={choice.isCorrect}
                  onCheckedChange={() => handleCorrectChange(index)}
                />
              </div>
            </div>
          ))}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right"></Label>
            <Button
              variant="outline"
              className="col-span-3"
              onClick={(e) => {
                e.preventDefault();
                setChoices([...choices, { choice: "", isCorrect: false }]);
              }}
            >
              Add a Choice
            </Button>
          </div>

          <div>
            <Label className="mb-2 mt-3">Explanation</Label>
            <HTMLEditor
              initialContent="<p>Enter explanation</p>"
              onChange={setExplanation}
              editorClassName="p-1 min-h-[120px] explanation-editor"
              toolbarClassName="p-px"
            />
          </div>
        </div>

        <DialogFooter>
          <Button disabled={addQuestion.isPending} onClick={handleSubmit}>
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

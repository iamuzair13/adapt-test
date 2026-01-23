/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { useAdminQuestions } from "./context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontalIcon } from "lucide-react";
import { EditQuestion } from "./edit";
import { DeleteQuestion } from "./delete";
import { Question } from "@/utils/types";
import { PermissionDropdownItem } from "@/components/ui/permission-dropdown-item";
export const QuestionsList = () => {
  const { query, setSelectedQuestion, selectedQuestion } = useAdminQuestions();

  const [toEdit, setToEdit] = React.useState<Question | null>(null);
  const [toDelete, setToDelete] = React.useState<Question | null>(null);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);

  const handleEdit = (question: Question) => {
    setToEdit(question);
    setOpenDropdown(null); // Close dropdown
  };

  const handleDelete = (question: Question) => {
    setToDelete(question);
    setOpenDropdown(null); // Close dropdown
  };

  return (
    <div>
      {toEdit !== null && (
        <EditQuestion q={toEdit} onClose={() => setToEdit(null)} />
      )}

      {toDelete !== null && (
        <DeleteQuestion q={toDelete} onClose={() => setToDelete(null)} />
      )}

      {query.isLoading ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">Loading questions...</p>
        </div>
      ) : query.error ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            An error occurred while fetching questions. Please try again.
          </p>
        </div>
      ) : query?.data?.questions?.length === 0 ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            No questions found for the given criteria.
          </p>
        </div>
      ) : (
        <div>
          <p className="mb-3 text-sm font-medium">
            {query.data?.total} questions found
          </p>
          <div className="rounded-md border w-full">
            {query?.data?.questions?.map((question: Question) => (
              <div
                key={question._id}
                onClick={() => setSelectedQuestion(question._id)}
                className={`cursor-pointer p-3 border-b last:border-none ${
                  selectedQuestion === question._id ? "bg-gray-100" : ""
                }`}
              >
                <div className="flex flex-row items-start">
                  <div className="flex-1">
                    <p className="text-xs font-mono font-medium text-muted-foreground">
                      ID:
                      <span className="font-semibold text-green-600">
                        {question._id.slice(18)}
                      </span>{" "}
                      • Subject:
                      <span className="font-semibold text-blue-600">
                        {question.subject}
                      </span>{" "}
                      • Book:
                      <span className="font-semibold text-purple-600">
                        {question.book || "N/A"}
                      </span>{" "}
                      • Topic:
                      <span className="font-semibold text-orange-600">
                        {question.topic || "N/A"}
                      </span>
                    </p>
                    <p className="font-medium text-sm mt-1">
                      {question.question}
                    </p>
                  </div>

                  <DropdownMenu open={openDropdown === question._id} onOpenChange={(open) => {
                    setOpenDropdown(open ? question._id : null);
                  }}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontalIcon className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <PermissionDropdownItem 
                        permission="edit" 
                        section="questions"
                        onClick={() => handleEdit(question)}
                      >
                        Edit question
                      </PermissionDropdownItem>
                      <PermissionDropdownItem
                        permission="delete"
                        section="questions"
                        onClick={() => handleDelete(question)}
                        className="text-red-600"
                      >
                        Delete question
                      </PermissionDropdownItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                {selectedQuestion === question._id && (
                  <div>
                    {question.image &&
                    !question.explanation?.includes(
                      question.image.split("?")[0]
                    ) ? (
                      <img
                        src={question.image}
                        alt=""
                        className="mt-2 w-full max-w-80 border object-contain rounded"
                      />
                    ) : null}
                    <ul className="text-sm p-4 py-2 list-disc">
                      {question.choices.map((choice, index) => (
                        <li
                          key={index}
                          className={` ${
                            choice.isCorrect
                              ? "text-green-600 font-bold w-fit"
                              : "text-gray-600"
                          }`}
                        >
                          {choice.choice} {choice.isCorrect ? "✅" : ""}
                        </li>
                      ))}
                    </ul>
                    {question.explanation ? (
                      <div className="p-2 bg-gray-200 rounded-md">
                        <h2 className="font-semibold text-sm mb-2">
                          Explanation
                        </h2>
                        <div
                          className="text-sm"
                          dangerouslySetInnerHTML={{
                            __html: question.explanation || "",
                          }}
                        ></div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

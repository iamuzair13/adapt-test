/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button } from "@/components/ui/button";
import React, { useCallback } from "react";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { cn } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { finishExamApi, submitAnswerApi } from "@/apis/exam";
import { CHOICES } from "@/utils/constants";
dayjs.extend(duration);

interface AttemptingProps {
  exam: any;
  setExam: (exam: any) => void;
}

const Attempting: React.FC<AttemptingProps> = ({ exam, setExam }) => {
  const examRef = React.useRef<any>(null);
  const [qIndex, setQIndex] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState<number>(0);

  const [attempted, setAttempted] = React.useState<number[]>(exam.answers);

  const submit = useMutation({
    mutationFn: submitAnswerApi,
    onSuccess: (data) => {
      setExam(data);
      // setQIndex((p) => (p + 1) % exam.answers?.length);
    },
  });

  // const timersMutation = useMutation({
  //   mutationFn: updateTimersApi,
  //   onSuccess: (data) => {
  //     setExam(data);
  //   },
  // });

  const finish = useMutation({
    mutationFn: () => finishExamApi(exam._id),
    onSuccess: (data) => {
      setExam(data);
    },
  });

  const handleAttempt = useCallback(
    (choice: number) => {
      setAttempted((prev) => {
        const newAttempted = [...prev];
        newAttempted[qIndex] = choice;
        return newAttempted;
      });
    },
    [qIndex]
  );

  React.useEffect(() => {
    if (!exam.endTime) return;

    const interval1 = setInterval(() => {
      const now = new Date();
      const end = new Date(new Date(exam.endTime).toISOString());
      const utc = new Date(now.toISOString());
      const diff = end.getTime() - utc.getTime();
      setTimeLeft(diff > 0 ? diff : 0);
    }, 1000);

    return () => clearInterval(interval1);
  }, [exam.endTime]);

  console.log(exam);

  const formattedTime = dayjs.duration(timeLeft).format("HH:mm:ss");

  return (
    <div
      ref={examRef}
      className="w-full flex flex-col gap-4 bg-white p-4 absolute inset-0"
    >
      <div className="w-full grid grid-cols-3 gap-2">
        <div className="flex flex-col items-start">
          <h2>{exam.title}</h2>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-3xl font-mono font-semibold">{formattedTime}</p>
        </div>

        <div className="flex flex-col items-end">
          <Button onClick={() => finish.mutate()} className="ml-auto">
            Finish Exam
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2 items-center border-y border-black py-2">
        <p>
          <span className="text-gray-600">
            Pending:
            <span className="font-bold font-mono">
              {
                exam?.questions?.filter(
                  (_: any, i: number) => attempted[i] === -1
                ).length
              }
            </span>
          </span>
          <span> / </span>
          <span className="text-amber-600">
            Attempted:
            <span className="font-bold font-mono">
              {
                exam?.questions?.filter(
                  (_: any, i: number) =>
                    attempted[i] !== -1 && exam.answers[i] === -1
                ).length
              }
            </span>
          </span>
          <span> / </span>
          <span className="text-green-600">
            Submitted:
            <span className="font-bold font-mono">
              {
                exam?.questions?.filter(
                  (_: any, i: number) => exam.answers[i] !== -1
                ).length
              }
            </span>
          </span>
        </p>
        <div className="w-full flex flex-row flex-wrap gap-0.5 font-mono text-xs font-medium">
          {exam?.questions?.map((question: any, index: number) => (
            <p
              onClick={() => {
                setQIndex(index);
              }}
              key={question._id}
              className={cn(
                "size-7 text-center select-none flex items-center justify-center cursor-pointer",
                index === qIndex ? "border border-black rounded-full" : "",
                exam.answers[index] !== -1
                  ? "text-green-600"
                  : attempted[index] !== -1
                  ? "text-amber-600"
                  : "text-gray-600"
              )}
            >
              {index + 1}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-row justify-end gap-3 items-start">
        <div className="flex flex-row gap-2 mr-8 mt-1">
          {exam?.questions[qIndex].choices.map((a: any, i: number) => (
            <p
              onClick={() => handleAttempt(i)}
              key={i}
              className={cn(
                "text-lg font-medium font-mono flex items-center justify-center cursor-pointer border rounded-full size-7",
                exam.answers[qIndex] === i && attempted[qIndex] === i
                  ? "text-green-600 border-green-600"
                  : exam.answers[qIndex] === i
                  ? "text-green-600"
                  : attempted[qIndex] === i
                  ? "text-amber-600 border-amber-600"
                  : ""
              )}
            >
              {CHOICES[i]}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-1">
          <Button
            disabled={
              exam.answers[qIndex] !== -1 ||
              attempted[qIndex] === -1 ||
              submit.isPending
            }
            onClick={() => {
              submit.mutate({
                id: exam._id,
                index: qIndex,
                choice: attempted[qIndex],
              });
              setQIndex((p) => (p + 1) % exam.answers?.length);
            }}
          >
            Submit
            {exam.answers[qIndex] !== -1
              ? "ted"
              : submit.isPending
              ? "ting"
              : ""}
          </Button>
        </div>
        <Button
          onClick={() => {
            submit.mutate({
              id: exam._id,
              index: qIndex,
              choice: attempted[qIndex],
            });
            setQIndex((p) => (p + 1) % exam.answers?.length);
          }}
          disabled={
            exam.answers[qIndex] === -1 ||
            exam.answers[qIndex] === attempted[qIndex] ||
            submit.isPending
          }
        >
          Resubmit
          {exam.answers[qIndex] !== -1 && submit.isPending ? "ting" : ""}
        </Button>
      </div>

      <div className="flex flex-col justify-start py-8 flex-1 w-full max-w-2xl mx-auto select-none">
        {/* <p className="font-medium text-muted-foreground font-mono text-xs mb-1">
          ID: {exam.questions[qIndex]._id.slice(18)}
        </p> */}
        <h2 className="font-semibold mb-6">
          {exam.questions[qIndex].question}
        </h2>
        {exam.questions[qIndex].image &&
        !exam.questions[qIndex].explanation?.includes(
          exam.questions[qIndex].image.split("?")[0]
        ) ? (
          <img
            src={exam.questions[qIndex].image}
            alt=""
            className="mt-2 w-full max-w-80 border object-contain rounded"
          />
        ) : null}
        <div className="flex flex-col gap-3 items-start">
          {exam.questions[qIndex].choices.map((choice: any, index: number) => (
            <div
              // onClick={() => handleAttempt(index)}
              key={choice._id}
              className={`text-sm font-medium rounded-md flex flex-row gap-2 ${
                exam.answers[qIndex] === index
                  ? "text-green-600"
                  : attempted[qIndex] === index
                  ? "text-amber-600"
                  : ""
              }`}
            >
              <p>{CHOICES[index]}:</p>
              {choice.choice}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-row w-full justify-start gap-2">
        <Button
          disabled={qIndex === 0}
          onClick={() => setQIndex((p) => p - 1)}
        >
          Prev
        </Button>
        <Button
          disabled={qIndex === exam.questions.length - 1}
          className="items-baseline"
          onClick={() => {
            setQIndex((p) => p + 1);
            // timersMutation.mutate({ id: exam._id, timers });
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Attempting;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { AdminHeading } from "@/components/admin/admin-heading";
import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteQueryApi, getQueriesApi, readQueryApi, replyQueryApi } from "@/apis/query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { CheckIcon, MailIcon, MailOpenIcon, XIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import dayjs from "dayjs";
import { toast } from "sonner";
import { HTMLEditor } from "@/components/html-editor";

export default function UsersPage() {
  const [showDetails, setShowDetails] = useState<any>(null);

  const [response, setResponse] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const queries = useQuery({
    queryKey: ["queries"],
    queryFn: getQueriesApi,
  });

  const read = useMutation({
    mutationFn: readQueryApi,
    onSuccess: () => {
      queries.refetch();
    },
  });

  const reply = useMutation({
    mutationFn: replyQueryApi,
    onSuccess: () => {
      toast.success("Reply sent successfully");
      queries.refetch();
      setResponse("");
      setShowDetails(null);
    },
  });

  const deleteQuery = useMutation({
    mutationFn: deleteQueryApi,
    onSuccess: () => {
      toast.success("Query deleted successfully");
      queries.refetch();
      setIsDeleting(false);
      setShowDetails(null);
    },
    onError: (error) => {
      toast.error("Failed to delete query");
      console.error("Delete query error:", error);
    },
  });
  return (
    <div className="flex flex-col gap-6">
      <AdminHeading title="Queries" desc="Manage user queries and feedback." />

      {showDetails ? (
        <Dialog
          open={showDetails !== null}
          onOpenChange={(v) => !v && setShowDetails(null)}
        >
          <DialogContent className="sm:max-w-2xl">
            <p className="text-sm">
              <strong>Recieved from:</strong> {showDetails.email}
            </p>

            <p className="text-sm bg-muted rounded p-2">
              {showDetails.message}
            </p>

            {showDetails?.reply ? (
              <div>
                <p className="mb-1 font-semibold text-sm">Reply:</p>
                <div
                  className="text-sm bg-muted rounded p-2 blog-editor"
                  dangerouslySetInnerHTML={{
                    __html: showDetails.reply,
                  }}
                ></div>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-3">
                  <Label>Reply:</Label>

                  <HTMLEditor
                    initialContent={"<p></p>"}
                    onChange={setResponse}
                    toolbarClassName="p-0.5"
                  />
                </div>

                <Button
                  disabled={!response.trim()}
                  onClick={() => {
                    reply.mutate({
                      id: showDetails._id,
                      reply: response,
                    });
                  }}
                >
                  Send Reply
                </Button>
                <Button variant="destructive" onClick={() => setIsDeleting(true)}>Delete</Button>
                <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
                  <DialogContent>
                    <p>Are you sure you want to delete this query?</p>
                                         <div className="flex justify-end gap-2">
                       <Button 
                         variant="destructive" 
                         onClick={() => deleteQuery.mutate({ id: showDetails._id })}
                         disabled={deleteQuery.isPending}
                       >
                         {deleteQuery.isPending ? "Deleting..." : "Delete"}
                       </Button>
                       <Button variant="outline" onClick={() => setIsDeleting(false)} disabled={deleteQuery.isPending}>Cancel</Button>
                     </div>
                  </DialogContent>
                </Dialog>
              </>
            )}
          </DialogContent>
        </Dialog>
      ) : null}

      {queries.isLoading ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">Loading queries...</p>
        </div>
      ) : queries.error ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            An error occurred while fetching queries. Please try again.
          </p>
        </div>
      ) : queries.data?.length === 0 ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">No queries found.</p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sender</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Read</TableHead>
                <TableHead>Replied</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queries.data?.map((query: any) => (
                <TableRow key={query._id} onClick={() => setShowDetails(query)}>
                  <TableCell className="w-10 px-2">
                    <div className="flex items-center gap-3">
                      <div>
                        {/* <div className="font-medium">{query.name}</div> */}
                        <div className="text-sm text-foreground">
                          {query.email}
                        </div>
                        <div className="text-muted-foreground text-xs font-mono">
                          ID: {query?.user?._id || "N/A"}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    {dayjs(query.createdAt).format("DD MMM YYYY, h:mm A")}
                  </TableCell>

                  <TableCell>
                    <p className="line-clamp-2 max-w-sm">{query.message}</p>
                  </TableCell>
                  <TableCell className="w-10 px-2">
                    {query?.readed ? (
                      <MailOpenIcon size="20" className="text-blue-600" />
                    ) : (
                      <MailIcon
                        size="20"
                        onClick={() => read.mutate({ id: query._id })}
                        className="text-purple-600"
                      />
                    )}
                  </TableCell>
                  <TableCell className="w-10 px-2">
                    {query?.reply ? (
                      <CheckIcon size="20" className="text-green-600" />
                    ) : (
                      <XIcon
                        size="20"
                        onClick={() => read.mutate({ id: query._id })}
                        className="text-gray-600"
                      />
                    )}
                  </TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isDeleting && (
        <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
          <DialogContent>
            <p>Are you sure you want to delete this query?</p>
                         <div className="flex justify-end gap-2">
               <Button 
                 variant="destructive" 
                 onClick={() => deleteQuery.mutate({ id: showDetails._id })}
                 disabled={deleteQuery.isPending}
               >
                 {deleteQuery.isPending ? "Deleting..." : "Delete"}
               </Button>
               <Button variant="outline" onClick={() => setIsDeleting(false)} disabled={deleteQuery.isPending}>Cancel</Button>
             </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

import Link from "next/link";
import { ArrowBigRightIcon } from "lucide-react";
const SubscriptionReminder = ({description}:{description:string}) => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex flex-col gap-2">
        <p className="text-sm text-blue-800">
          <strong>Free Trial:</strong> {description}
          
        </p>
        <Link href="/dashboard/subscription" className="text-white font-bold border p-2  rounded-md bg-blue-500 px-4 w-fit flex items-center gap-2">
            Buy a plan
            <ArrowBigRightIcon className="w-4 h-4" />
          </Link> 
      </div>
  )
}

export default SubscriptionReminder;
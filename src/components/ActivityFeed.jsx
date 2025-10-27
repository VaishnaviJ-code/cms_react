import { Calendar, User, Pill, DollarSign, FileText } from 'lucide-react'

const activityIcons = {
  appointment: { icon: Calendar, color: 'text-blue-600 bg-blue-50' },
  patient: { icon: User, color: 'text-green-600 bg-green-50' },
  prescription: { icon: Pill, color: 'text-purple-600 bg-purple-50' },
  billing: { icon: DollarSign, color: 'text-orange-600 bg-orange-50' },
  report: { icon: FileText, color: 'text-gray-600 bg-gray-50' },
}

export default function ActivityFeed({ activities }) {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => {
          const { icon: Icon, color } = activityIcons[activity.type] || activityIcons.report
          
          return (
            <div key={index} className="flex gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer">
              <div className={`p-2 rounded-lg ${color} flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 font-medium">{activity.title}</p>
                <p className="text-xs text-gray-600 truncate">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

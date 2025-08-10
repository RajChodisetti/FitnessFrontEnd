"use client"

import { useState } from "react"
import { Camera, Plus, Target, TrendingUp, Zap, Activity, Apple, Clock, FlameIcon as Fire, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import SignIn from "@/components/signin"

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [caloriesConsumed, setCaloriesConsumed] = useState(1450)
  const [caloriesBurned, setCaloriesBurned] = useState(320)
  const calorieGoal = 2000
  const netCalories = caloriesConsumed - caloriesBurned
  const remainingCalories = calorieGoal - netCalories

  const recentMeals = [
    { name: "Grilled Chicken Salad", calories: 420, time: "12:30 PM", image: "/placeholder.svg?height=60&width=60" },
    {
      name: "Greek Yogurt with Berries",
      calories: 180,
      time: "10:15 AM",
      image: "/placeholder.svg?height=60&width=60",
    },
    { name: "Avocado Toast", calories: 350, time: "8:00 AM", image: "/placeholder.svg?height=60&width=60" },
  ]

  const workoutRecommendations = [
    { name: "HIIT Cardio", duration: "25 min", calories: 300, intensity: "High" },
    { name: "Strength Training", duration: "45 min", calories: 250, intensity: "Medium" },
    { name: "Yoga Flow", duration: "30 min", calories: 120, intensity: "Low" },
  ]

  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  // Show sign-in page if not logged in
  if (!isLoggedIn) {
    return <SignIn onLoginSuccess={handleLoginSuccess} />
  }

  // Show main fitness app if logged in
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header with Logout */}
        <div className="text-center py-4 relative">
          <h1 className="text-2xl font-bold text-gray-900">FitVision</h1>
          <p className="text-gray-600">AI-Powered Fitness Companion</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="absolute right-0 top-4 text-gray-500 hover:text-gray-700"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>

        {/* Calorie Overview Card */}
        <Card className="bg-white shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              Today's Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{remainingCalories}</div>
              <div className="text-sm text-gray-600">calories remaining</div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold text-green-600">{caloriesConsumed}</div>
                <div className="text-xs text-gray-500">Consumed</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-orange-600">{caloriesBurned}</div>
                <div className="text-xs text-gray-500">Burned</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-blue-600">{calorieGoal}</div>
                <div className="text-xs text-gray-500">Goal</div>
              </div>
            </div>

            <Progress value={(netCalories / calorieGoal) * 100} className="h-2" />
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button className="h-20 flex-col gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
            <Camera className="h-6 w-6" />
            Scan Food
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-blue-200 hover:bg-blue-50">
            <Activity className="h-6 w-6 text-blue-600" />
            Log Workout
          </Button>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="meals" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="meals">Meals</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="meals" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Apple className="h-5 w-5 text-green-600" />
                  Recent Meals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentMeals.map((meal, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Image
                      src={meal.image || "/placeholder.svg"}
                      alt={meal.name}
                      width={50}
                      height={50}
                      className="rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{meal.name}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {meal.time}
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {meal.calories} cal
                    </Badge>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-3">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Manual Entry
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workouts" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Zap className="h-5 w-5 text-orange-600" />
                  Recommended Workouts
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Based on your calorie balance:{" "}
                  {remainingCalories > 0 ? `${remainingCalories} calories to burn` : "Great job staying on track!"}
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {workoutRecommendations.map((workout, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-gray-900">{workout.name}</div>
                      <Badge
                        variant={
                          workout.intensity === "High"
                            ? "destructive"
                            : workout.intensity === "Medium"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {workout.intensity}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{workout.duration}</span>
                      <span className="flex items-center gap-1">
                        <Fire className="h-3 w-3" />
                        {workout.calories} cal
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Today's Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <Activity className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-medium">Morning Run</div>
                      <div className="text-sm text-gray-600">30 minutes</div>
                    </div>
                  </div>
                  <Badge className="bg-orange-100 text-orange-700">320 cal</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Weekly Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-medium text-blue-900 mb-1">Calorie Balance Trend</div>
                  <div className="text-sm text-blue-700">
                    You've maintained a healthy deficit of 200-300 calories daily this week. Great progress!
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-medium text-green-900 mb-1">Food Recognition Accuracy</div>
                  <div className="text-sm text-green-700">
                    AI identified 94% of your meals correctly. Consider manual verification for mixed dishes.
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="font-medium text-purple-900 mb-1">Workout Consistency</div>
                  <div className="text-sm text-purple-700">
                    5 out of 7 days active this week. Try adding light activities on rest days.
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Health Connect Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Google Fit</span>
                    <Badge className="bg-green-100 text-green-700">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Samsung Health</span>
                    <Badge className="bg-green-100 text-green-700">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Apple Health</span>
                    <Badge variant="secondary">Not Connected</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

IF you wnat to add video do compy this formate and put inside the video.json file -----------------------------------------------

  {
    "id": "zserXul06Ak", -- id of the video 
    "title": "Assignment 1", -- change according to you 
    "short": "Your first Assignment", 
    "description": "This is the first practice Assignment which you have to do",
    "resources": [
      { "name": "Exercise 1 PDF", "link": "files/ex1.pdf" },   -- what ever link you want to give or pdf file but make soure you have uploded it in the pdf folder first if you waht to give pdf 
      { "name": "Reference Guide", "link": "https://jobyaari.com/" }
    ],
    "quiz": "#", -- the google quize link or any other pass yo are using give direct link in the place of #
    "announcements": [
  { "text": "Submit assignments within a day.", "type": "warning" }, these are the category announcements please use accordingly, every type has it different meaning 
  { "text": "Watch this after assignment 1 is done.", "type": "info" },
  { "text": "System downtime tomorrow at 10AM.", "type": "urgent" }
]
  },

*****************------------------------------------------------------------------
add announcements in the fornt page then you have to change the announcements.json file 
* If only text then --  { "text": "🚀 Welcome to the LMS! New employees orientation starts Monday 9 AM." },

* If text and in that some link then -- 
 { 
    "text": "📂 Complete your first assignment by Friday.", 
    "link": "https://yourcompany.com/assignments" 
  },
  

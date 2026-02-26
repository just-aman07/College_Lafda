const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const User = require("./models/User");
const Match = require("./models/Match");
const Message = require("./models/Message");

const conversations = [
  // Priya Sharma
  [
    { me: false, text: "Hey! I saw you are into tech too" },
    { me: true,  text: "Hey Priya! Yeah, what languages do you work with?" },
    { me: false, text: "Mostly Python and JavaScript. You?" },
    { me: true,  text: "Same! I am really into full-stack stuff lately" },
    { me: false, text: "Nice! We should collaborate on a project sometime" },
    { me: true,  text: "That sounds awesome, I would love that" },
    { me: false, text: "Great! Maybe after the midsems?" },
    { me: true,  text: "Perfect, lets plan it out then" },
  ],
  // Riya Patel
  [
    { me: true,  text: "Hi Riya! Your profile caught my eye" },
    { me: false, text: "Haha thanks! What are you studying?" },
    { me: true,  text: "BDA as well! Do you work with any ML frameworks?" },
    { me: false, text: "Yeah, TensorFlow and scikit-learn mostly" },
    { me: true,  text: "Cool, I have been experimenting with PyTorch lately" },
    { me: false, text: "Ooh nice, we should compare notes sometime" },
    { me: true,  text: "Definitely! Coffee at CCD this weekend?" },
    { me: false, text: "Sounds like a plan" },
  ],
  // Ananya Singh
  [
    { me: false, text: "Hey! You matched with me" },
    { me: true,  text: "Hey Ananya! The robotics club sounds so cool" },
    { me: false, text: "It is! We just built a line-following bot last week" },
    { me: true,  text: "No way, thats awesome! Can I come see it?" },
    { me: false, text: "Of course! We meet every Thursday in Block E" },
    { me: true,  text: "I will be there for sure" },
  ],
  // Sneha Gupta
  [
    { me: true,  text: "Hey Sneha! Fellow full-stack dev here" },
    { me: false, text: "Omg finally someone who gets it" },
    { me: true,  text: "React or Angular?" },
    { me: false, text: "React all the way! You?" },
    { me: true,  text: "Same here! React + Node is my go-to stack" },
    { me: false, text: "We are literally twins lol. What projects are you working on?" },
    { me: true,  text: "Building a dating app actually" },
    { me: false, text: "Wait thats so cool! Tell me more about it" },
    { me: true,  text: "Its for our college, I will show you sometime" },
    { me: false, text: "Yes please! I would love to see the code" },
  ],
  // Kavya Reddy
  [
    { me: false, text: "Hi there! You are from the tech side right?" },
    { me: true,  text: "Hey Kavya! Yeah BDA. Hows MBA going?" },
    { me: false, text: "Hectic but fun! Marketing is my passion" },
    { me: true,  text: "Thats great! I could use some marketing help for my app" },
    { me: false, text: "Really? I would love to help! What kind of app?" },
    { me: true,  text: "A campus social app. We could make a great team" },
    { me: false, text: "I am in! Lets discuss over lunch tomorrow?" },
    { me: true,  text: "Done deal" },
  ],
  // Ishita Verma
  [
    { me: true,  text: "Hi Ishita! Your design portfolio is amazing" },
    { me: false, text: "Aww thank you so much!" },
    { me: true,  text: "Do you use Figma or Adobe XD?" },
    { me: false, text: "Figma mostly, its so much smoother for collaboration" },
    { me: true,  text: "Agreed! I need a designer for my project actually" },
    { me: false, text: "Ooh interesting, tell me more!" },
    { me: true,  text: "Its a React Native app, needs a modern UI revamp" },
    { me: false, text: "I would love to take a look at it! Send me the details?" },
  ],
  // Meera Joshi
  [
    { me: false, text: "Hey! Have you explored Chandigarh much?" },
    { me: true,  text: "Hey Meera! A little bit, mostly Sukhna Lake and Rock Garden" },
    { me: false, text: "You should visit Elante Mall and the Rose Garden too!" },
    { me: true,  text: "Sounds fun! Would you be my tour guide?" },
    { me: false, text: "Haha sure! I know all the hidden gems" },
    { me: true,  text: "This weekend then?" },
    { me: false, text: "Lets do it!" },
  ],
  // Nisha Kapoor
  [
    { me: true,  text: "Hey Nisha! AI/ML researcher sounds impressive" },
    { me: false, text: "Haha it sounds fancier than it is" },
    { me: true,  text: "What are you researching currently?" },
    { me: false, text: "NLP stuff, working on a sentiment analysis model" },
    { me: true,  text: "Thats really cool! What dataset are you using?" },
    { me: false, text: "IMDB reviews for now, planning to move to Twitter data" },
    { me: true,  text: "I worked with Twitter API before, happy to help!" },
    { me: false, text: "Omg yes please! That would be amazing" },
    { me: true,  text: "Lets set up a time to work on it together" },
    { me: false, text: "How about tomorrow after the 3pm lecture?" },
  ],
  // Tanya Malhotra
  [
    { me: false, text: "Hey! Fellow CU student here" },
    { me: true,  text: "Hi Tanya! I see you love coffee too" },
    { me: false, text: "Obsessed is the right word! Have you tried the new cafe near Gate 2?" },
    { me: true,  text: "No! Is it good?" },
    { me: false, text: "Their cold brew is to die for, trust me" },
    { me: true,  text: "Okay now I HAVE to try it" },
    { me: false, text: "Lets go together! My treat for the first one" },
    { me: true,  text: "Deal! When are you free?" },
    { me: false, text: "Tomorrow evening works?" },
    { me: true,  text: "Perfect, see you there!" },
  ],
  // Simran Kaur
  [
    { me: true,  text: "Hey Simran! Love your photography work" },
    { me: false, text: "Thank you! Do you click pictures too?" },
    { me: true,  text: "A little bit, mostly landscapes on my phone" },
    { me: false, text: "Phone photography can be amazing! What phone do you use?" },
    { me: true,  text: "iPhone 15. But your DSLR shots are on another level" },
    { me: false, text: "Haha thanks! I can teach you some tricks if you want" },
    { me: true,  text: "I would love that! Maybe a photo walk around campus?" },
    { me: false, text: "Yes! Golden hour tomorrow?" },
  ],
];

async function seedChats() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for chat seeding");

    var myUser = await User.findOne({ email: "aman@cuchd.in" });
    if (!myUser) {
      console.log("Your account not found. Please register and run seed.js first.");
      process.exit(1);
    }

    var matches = await Match.find({
      $or: [{ user1: myUser._id }, { user2: myUser._id }]
    }).populate("user1 user2");

    if (matches.length === 0) {
      console.log("No matches found. Run seed.js first.");
      process.exit(1);
    }

    var matchIds = matches.map(function(m) { return m._id; });
    await Message.deleteMany({ match: { $in: matchIds } });
    console.log("Cleared existing chat messages");

    var nameOrder = [
      "Priya Sharma", "Riya Patel", "Ananya Singh", "Sneha Gupta",
      "Kavya Reddy", "Ishita Verma", "Meera Joshi", "Nisha Kapoor",
      "Tanya Malhotra", "Simran Kaur"
    ];

    var totalMessages = 0;

    for (var i = 0; i < matches.length; i++) {
      var m = matches[i];
      var other = m.user1._id.equals(myUser._id) ? m.user2 : m.user1;
      var idx = nameOrder.indexOf(other.name);
      var convo = (idx >= 0 && idx < conversations.length) ? conversations[idx] : conversations[0];

      var now = Date.now();
      var baseTime = now - (convo.length * 3600000);

      for (var j = 0; j < convo.length; j++) {
        var msg = convo[j];
        var message = new Message({
          match: m._id,
          sender: msg.me ? myUser._id : other._id,
          text: msg.text,
          createdAt: new Date(baseTime + j * 1800000),
        });
        await message.save();
        totalMessages++;
      }

      console.log("Created " + convo.length + " messages with " + other.name);
    }

    console.log("Done! " + totalMessages + " chat messages created across " + matches.length + " conversations.");
    process.exit(0);
  } catch (err) {
    console.error("Chat seed error:", err);
    process.exit(1);
  }
}

seedChats();

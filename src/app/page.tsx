'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import { motion } from 'framer-motion';

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto p-8">
        {/* Hero Section */}
        <motion.section
          id="hero"
          className="text-center py-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Avatar className="w-32 h-32 mx-auto mb-4">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-5xl font-bold text-primary">Your Name</motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground mt-2">Full-Stack Developer | UI/UX Enthusiast</motion.p>
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto mt-4">
            Welcome to my digital space! I build beautiful, functional, and responsive web applications.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-6">
            <Button size="lg">Get In Touch</Button>
          </motion.div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          id="projects"
          className="py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <h3 className="text-4xl font-bold text-center mb-12">My Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <motion.div variants={itemVariants}>
              <Card className="bg-card border h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Project One</CardTitle>
                  <CardDescription>A brief description of the first amazing project.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p>Technologies used: Next.js, Tailwind CSS, shadcn/ui</p>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="secondary">View Code</Button>
                  <Button>Live Demo</Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Project Card 2 */}
            <motion.div variants={itemVariants}>
              <Card className="bg-card border h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Project Two</CardTitle>
                  <CardDescription>A brief description of the second amazing project.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p>Technologies used: React, Node.js, Express</p>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="secondary">View Code</Button>
                  <Button>Live Demo</Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Project Card 3 */}
            <motion.div variants={itemVariants}>
              <Card className="bg-card border h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Project Three</CardTitle>
                  <CardDescription>A brief description of the third amazing project.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p>Technologies used: Vue, Firebase, Vuetify</p>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="secondary">View Code</Button>
                  <Button>Live Demo</Button>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <section id="contact" className="text-center py-20">
          <h3 className="text-4xl font-bold">Get In Touch</h3>
          <p className="text-muted-foreground mt-2">Have a project in mind or just want to say hi? Feel free to reach out.</p>
          <div className="mt-6">
            <Button size="lg" variant="outline" className="text-lg">your.email@example.com</Button>
          </div>
        </section>
      </main>
      <footer className="text-center py-4 border-t">
        <p>&copy; 2025 Your Name. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
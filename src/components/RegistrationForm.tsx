import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email").max(255),
  institution: z.string().min(2, "Institution is required").max(200),
  teamSize: z.string().min(1, "Please select a team size"),
  experience: z.string().min(1, "Please select your experience level"),
  interests: z.string().max(500, "Keep it under 500 characters").optional(),
  motivation: z.string().min(10, "Tell us a bit more about your motivation").max(1000),
});

type FormValues = z.infer<typeof formSchema>;

export function RegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      institution: "",
      teamSize: "",
      experience: "",
      interests: "",
      motivation: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Form submitted:", data);
    // TODO: Connect to Google Forms / backend
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="stoic-card p-8 md:p-12 text-center"
      >
        {/* Custom animation hook here */}
        <div className="w-20 h-20 mx-auto mb-6 pixel-border-gold bg-accent/10 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-accent" />
        </div>
        <h3 className="font-pixel text-lg text-foreground mb-4">
          REGISTRATION COMPLETE
        </h3>
        <p className="font-serif text-muted-foreground mb-6">
          Welcome to No-Code Yuga, fellow innovator! Check your email for further
          instructions on your journey to the arena.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="btn-pixel"
        >
          Register Another
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="stoic-card p-6 md:p-10"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-pixel text-[10px] text-foreground">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Marcus Aurelius"
                      className="font-serif bg-background border-2 border-border focus:border-accent transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="font-serif text-xs" />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-pixel text-[10px] text-foreground">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="stoic@philosophy.edu"
                      className="font-serif bg-background border-2 border-border focus:border-accent transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="font-serif text-xs" />
                </FormItem>
              )}
            />

            {/* Institution */}
            <FormField
              control={form.control}
              name="institution"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-pixel text-[10px] text-foreground">
                    Institution
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Academy of Athens"
                      className="font-serif bg-background border-2 border-border focus:border-accent transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="font-serif text-xs" />
                </FormItem>
              )}
            />

            {/* Team Size */}
            <FormField
              control={form.control}
              name="teamSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-pixel text-[10px] text-foreground">
                    Team Size
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-serif bg-background border-2 border-border focus:border-accent">
                        <SelectValue placeholder="Select team size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">Solo (1 person)</SelectItem>
                      <SelectItem value="2">Duo (2 people)</SelectItem>
                      <SelectItem value="3">Trio (3 people)</SelectItem>
                      <SelectItem value="4">Squad (4 people)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-serif text-xs" />
                </FormItem>
              )}
            />

            {/* Experience Level */}
            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel className="font-pixel text-[10px] text-foreground">
                    No-Code Experience
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-serif bg-background border-2 border-border focus:border-accent">
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner - New to no-code</SelectItem>
                      <SelectItem value="intermediate">
                        Intermediate - Built a few projects
                      </SelectItem>
                      <SelectItem value="advanced">
                        Advanced - Comfortable with multiple tools
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-serif text-xs" />
                </FormItem>
              )}
            />
          </div>

          {/* Interests */}
          <FormField
            control={form.control}
            name="interests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-pixel text-[10px] text-foreground">
                  Areas of Interest (Optional)
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="AI, EdTech, HealthTech, FinTech, SocialGood..."
                    className="font-serif bg-background border-2 border-border focus:border-accent transition-colors"
                  />
                </FormControl>
                <FormMessage className="font-serif text-xs" />
              </FormItem>
            )}
          />

          {/* Motivation */}
          <FormField
            control={form.control}
            name="motivation"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-pixel text-[10px] text-foreground">
                  Why No-Code Yuga?
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Share your motivation for joining this competition..."
                    rows={4}
                    className="font-serif bg-background border-2 border-border focus:border-accent transition-colors resize-none"
                  />
                </FormControl>
                <FormMessage className="font-serif text-xs" />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full btn-gold flex items-center justify-center gap-2"
          >
            <Send size={16} />
            SUBMIT REGISTRATION
          </motion.button>
        </form>
      </Form>
    </motion.div>
  );
}

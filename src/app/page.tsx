import HomePage from "@/components/home/home";

// Generate metadata dynamically based on the recipe
export async function generateMetadata(){
  
    return {
      title: "Gravity Team",
      description: "Gravity Team | cryptocurrency stuff",
    }
}

export default async function Home() {

  return (
    <div>
      <HomePage />
    </div>
  );
}

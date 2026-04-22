import { getWinningNumbers } from "@/app/lib/lottery.js";

export async function POST(request) {
    const body = await request.json();
    const { numbers } = body;

    const winningNumbers = getWinningNumbers();

    const matches = numbers.filter(num => winningNumbers.includes(num));

    let prize = "You lose";

    if (matches.length == 5) prize = "$100,000";
    else if (matches.length == 4) prize = "$100";
    else if (matches.length == 3) prize = "$15";
    else if (matches.length == 2) prize = "$10";
    else if (matches.length == 1) prize = "$5";

    return new Response(JSON.stringify({
        yourNumbers: numbers,
        winningNumbers,
        matches,
        prize
    }), {
        headers: {
            "Content-Type": "application/json"
        }
    });
}
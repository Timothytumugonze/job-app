import connectDB from "./db";
import { Board } from "./models";
import column from "./models/column";


const DEFAULT_COLUMNS: Array<{ name: string; order: number }> = [
    {
        name: "wish List",
        order: 0,
    },
    { name: "Applied", order: 1 },
    { name: "Interviewing", order: 2 },
    { name: "Offer", order: 3 },
    { name: "Rejected", order: 4 },
];


export async function initializeUserBoard(userId: string) {
    
    try {
        await connectDB();
        
        // CHECK ID THE BOARD ALREADY EXITS

        const existingBoard = await Board.findOne({ userId, name: "Job Hunt" });

        if (existingBoard) {
            
            return existingBoard;
        }

        // create the board
        const board = await Board.create({

            name: "Job Hunt",
            userId,
            columns: []
        })
        // create default columns

        const columns = await Promise.all(
            DEFAULT_COLUMNS.map((col) =>
                column.create({
                    name: col.name,
                    order: col.order,
                    boarderId: board._id,
                    jobApplication: [],
                })
            )
        );

        // update the board with the new column ids

        board.columns = columns.map((col) => col._id);

        await board.save();
        return board;
    } catch (err) {
        throw err;
    }
}
// async function initializeUserBoard(id: string) {
//   try {
//     const boards = db.collection("boards");

//     const existingBoard = await boards.findOne({ userId: id });
//     if (existingBoard) {
//       return;
//     }
      
//     await boards.insertOne({
//       userId: id,
//       title: "My Board",
//       columns: [
//         { id: "todo", title: "To do", tasks: [] },
//         { id: "in-progress", title: "In Progress", tasks: [] },
//         { id: "done", title: "Done", tasks: [] },
//       ],
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     });
//   } catch (error) {
//     console.error("Failed to initialize user board:", error);
//   }
// }


// 1. Event loop is the single thread that allows Node.js to perform non-blocking operations
// 2. libuv is a c library that allows the js code to have operations with the os
// 3. v8 engine passes into API bindings then to libuv checks if it can be handeld by os if not it assigns the task to a thread while the main thread continues executing the rest of the code. Once the background task finishes,libuv places its callback function into the Event Queue, and then it is pushed into the call stack
// 4. Call Stack: Managed by V8, (LIFO) , is where synchronous JavaScript code is executed. calling the fucntion pushes it here and the return pops it out
//    Event Queue: Managed by libuv,(FIFO), is the "waiting room" for the callback functions of completed async operations.
//    Event Loop: monitors both structures. checks if Call Stack is empty; if it is, it takes the first callback from the Event Queue and pushes it onto the Call Stack for execution.
// 5. thread pool is number threads that used by libuv to exec operatons async default is 4 
//      set UV_THREADPOOL_SIZE=8
// 6. blocking : sync code takes and uses the main thread and prevents any other requests 
//    nonblocking : Executes async. The main thread hands the operation off to Libuv and immediately moves on to the next line of code. The result is handled later via a callback once the operation completes.
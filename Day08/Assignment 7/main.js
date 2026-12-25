const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function connectDB() {
    try{
        const connection = await.db.getConnection()
        console.log("Database connected")
        connection.release()
    }
    catch(err){
        console.log("ERROR:",err)
        throw err
    }
}

// Users Management -> users table
async function getAllUsers(){
    try{
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err){
        console.log("ERROR:", err)
    }
}

async function getUserById(userId){
    try{
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function getUserByEmail(email) {
    try{
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try{
        const sql = `INSERT INTO users (name, email, password, phone, designation, role)
                    VALUES(?, ?, ?, ?, ?, ?)`
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        return result.insertId
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function updateUser(userId, name, phone, designation) {
    try{
        const sql = `UPDATE users SET name = ?, phone = ?, designation = ?
        WHERE user_id = ?`
        const[result] = await db.execute(sql, [name, phone, designation, userId])
        return result.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function updateUserStatus(userId, status) {
    try{
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const[result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function deleteUser(userId) {
    try{
        const sql = "DELETE FROM users WHERE user_id = ?"
        const[result] = await db.execute(sql, [userId])
        return result.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

// Courses Management -> Courses table
async function getAllCourses() {
    try{
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function getCourseById(courseId) {
    try{
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try{
        const sql = `INSERT INTO courses(course_name, description, start_date, endDate, totalPlannedHours)
                    VALUES (?, ?, ?, ?, ?)`
        const[result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours])
        return result.insertId
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try{
        const sql = `UPDATE courses SET course_name = ?, desciption = ?, start_date = ?, end_date = ?, total_planned_hours = ?
                    WHERE course_id = ?`
        const[result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return result.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function updateCourseStatus(courseId, status) {
    try{
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const[result] = await db.execute(sql, [status,courseId])
        return result.affectedRows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function deleteCourse(courseId) {
    try{
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const[result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function getCoursesByStatus(status) {
    try{
        const sql = "SELECT * FROM courses WHERE status = ?"
        const[rows] = await db.execute(sql, [status])
        return rows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

// Modules Management -> Modules table
async function getAllModules() {
    try{
        const[rows] = await db.execute("SELECT * FROM modules")
        return rows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function getModuleById(moduleId) {
    try{
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const[rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function getModulesByCourse(courseId) {
    try{
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function createModule(courseId, moduleName, desciption, plannedHours) {
    try{
        const sql = `INSERT INTO modules(course_id, module_name, description, planned_hours)
                    VALUES(?, ?, ?, ?)`
        const[result] = await db.execute(sql, [courseId, moduleName, desciption, plannedHours])
        return result.insertId
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function updateModule(moduleId, module_name, desciption, plannedHours) {
    try{
        const sql = `UPDATE modules SET module_name = ?, description = ?, plannedHours = ? 
                    WHERE module_id = ?`
        const [result] = await db.execute(sql, [module_name, desciption, plannedHours, moduleId])
        return result.affectedRows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function updateCourseStatus(moduleId, status) {
    try{
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const[result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function deleteModule(moduleId) {
    try{
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const[result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch{
        console.log("ERROR:",err)
    }
}

async function main() {
    try{
        await connectDB()

        // USERS MANAGEMENT

        // const users = await getAllUsers()
        // console.log(users)

        // const user = await getUserById(1)
        // console.log(user)

        // const user = await getUserByEmail('nilesh1@gmail.com')
        // console.log(user)

        // const id = await createUser(
        //     'Rahul', 'rahul@gmail.com', 'admin#123',
        //     '9876543210', 'Developer', 'student'
        // )
        // console.log("New User ID:", id)

        // const count = await updateUser(1, 'Rahul', '9876543210', 'Manager')
        // console.log("Users updated:", count)

        // const count = await updateUserStatus(1, 'active')
        // console.log("Status changed:", count)

        // const count = await deleteUser(1)
        // console.log("Users deleted:", count)


        // COURSES MANAGEMENT

        // const courses = await getAllCourses()
        // console.log(courses)

        // const course = await getCourseById(1)
        // console.log(course)

        // const id = await createCourse(
        //     'MERN Stack', 'Full Stack Development',
        //     '2026-12-01', '2027-03-01', 120
        // )
        // console.log("New Course ID:", id)

        // const count = await updateCourse(
        //     1, 'MERN Full Stack', 'Web Development',
        //     '2026-12-01', '2027-03-01', 150
        // )
        // console.log("Courses updated:", count)

        // const count = await updateCourseStatus(1, 'active')
        // console.log("Course status changed:", count)

        // const count = await deleteCourse(1)
        // console.log("Courses deleted:", count)

        // const courses = await getCoursesByStatus('active')
        // console.log(courses)


        // MODULES MANAGEMENT

        // const modules = await getAllModules()
        // console.log(modules)

        // const module = await getModuleById(1)
        // console.log(module)

        // const modules = await getModulesByCourse(1)
        // console.log(modules)

        // const id = await createModule(
        //     1, 'JavaScript', 'Introduction to JavaScript', 30
        // )
        // console.log("New Module ID:", id)

        // const count = await updateModule(
        //     1, 'Advanced JavaScript', 'Advanced concepts', 40
        // )
        // console.log("Modules updated:", count)

        // const count = await updateModuleStatus(1, 'active')
        // console.log("Module status changed:", count)

        // const count = await deleteModule(1)
        // console.log("Modules deleted:", count)

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
        console.log("Database connection closed")
    }
}

main()
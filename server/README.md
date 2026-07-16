# RestaurantHub File Server

A Express.js-based file server for the RestaurantHub restaurant management system.

## Features

- ✅ File upload and download
- ✅ Multiple file upload support
- ✅ File listing and deletion
- ✅ CORS-enabled for frontend integration
- ✅ Environment variable configuration
- ✅ RESTful API endpoints
- ✅ Basic restaurant data endpoints
- ✅ Error handling and validation

## Installation

### 1. Install Dependencies

```bash
npm install
```

This installs:
- `express` - Web framework
- `cors` - Cross-origin support
- `dotenv` - Environment configuration
- `multer` - File upload handling
- `nodemon` - Auto-reload (dev)
- `concurrently` - Run multiple processes

### 2. Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `CORS_ORIGIN` - Frontend URL for CORS

## Running the Server

### Development Mode

```bash
npm run server:dev
```

This uses `nodemon` for auto-reload on file changes.

### Production Mode

```bash
npm run server
```

### Run Both Frontend and Server

```bash
npm start
```

This runs both Vite (frontend) and Express server concurrently.

## API Endpoints

### Health Check

```
GET /api/health
```

Response:
```json
{ "status": "ok", "message": "Server is running" }
```

### File Upload (Single)

```
POST /api/upload
Content-Type: multipart/form-data
Body: { "file": <file> }
```

Response:
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "filename": "file-1234567890.jpg",
    "originalname": "photo.jpg",
    "path": "/uploads/file-1234567890.jpg",
    "size": 102400,
    "mimetype": "image/jpeg"
  }
}
```

### File Upload (Multiple)

```
POST /api/upload-multiple
Content-Type: multipart/form-data
Body: { "files": [<file1>, <file2>, ...] }
```

Response:
```json
{
  "success": true,
  "message": "3 files uploaded successfully",
  "files": [
    {
      "filename": "file-1234567890.jpg",
      "originalname": "photo1.jpg",
      "path": "/uploads/file-1234567890.jpg",
      "size": 102400,
      "mimetype": "image/jpeg"
    }
  ]
}
```

### Get File List

```
GET /api/files
```

Response:
```json
{
  "success": true,
  "files": [
    {
      "filename": "file-1234567890.jpg",
      "path": "/uploads/file-1234567890.jpg",
      "size": 102400
    }
  ]
}
```

### Delete File

```
DELETE /api/files/:filename
```

Response:
```json
{ "success": true, "message": "File deleted successfully" }
```

### Serve Uploaded Files

```
GET /uploads/:filename
```

Directly access uploaded files.

## Restaurant API Endpoints

### Get All Foods

```
GET /api/foods
```

Returns array of food items with name, category, price, rating.

### Get Food by ID

```
GET /api/foods/:id
```

Returns specific food item details.

### Get Orders

```
GET /api/orders
```

Returns list of orders with customer, total, status.

### Get Reservations

```
GET /api/reservations
```

Returns list of reservations with guest info and status.

## File Upload Configuration

### Allowed File Types

- Images: jpeg, jpg, png, gif
- Documents: pdf, doc, docx, txt

### Size Limits

- Maximum file size: 50MB
- Maximum files per upload: 10

### Storage

- Uploaded files stored in: `server/uploads/`
- Directory created automatically if it doesn't exist

## Project Structure

```
server/
├── server.js          # Main server file
├── README.md          # This file
├── uploads/           # Uploaded files (auto-created)
└── logs/              # Log files (optional)
```

## Environment Variables

### Required

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

### Optional

```env
NODE_ENV=development
API_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=27017
DB_NAME=restauranthub
JWT_SECRET=your_secret_key
RESTAURANT_NAME=RestaurantHub
RESTAURANT_EMAIL=info@example.com
RESTAURANT_PHONE=+1-555-0123
RESTAURANT_ADDRESS=123 Street, City
```

## Usage Examples

### Upload a File (cURL)

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@/path/to/image.jpg"
```

### Upload Multiple Files (cURL)

```bash
curl -X POST http://localhost:3000/api/upload-multiple \
  -F "files=@/path/to/file1.jpg" \
  -F "files=@/path/to/file2.png"
```

### Get Files List (cURL)

```bash
curl http://localhost:3000/api/files
```

### Delete a File (cURL)

```bash
curl -X DELETE http://localhost:3000/api/files/filename.jpg
```

## Error Handling

### No File Uploaded

```json
{ "error": "No file uploaded" }
```

HTTP Status: 400

### File Type Not Allowed

```json
{ "error": "Only image and document files are allowed" }
```

HTTP Status: 400

### File Not Found

```json
{ "error": "File not found" }
```

HTTP Status: 404

### Server Error

```json
{ "error": "Internal server error" }
```

HTTP Status: 500

## Security Features

- ✅ File type validation
- ✅ File size limits
- ✅ Directory traversal prevention
- ✅ CORS configuration
- ✅ Secure file naming (UUID-based)
- ✅ Error sanitization

## Development Tips

### Auto-Reload

Use `npm run server:dev` with nodemon for automatic server restart on file changes.

### Debug Mode

Set `LOG_LEVEL=debug` in .env for detailed logging.

### CORS Issues

If frontend can't access server, check:
1. Server is running on correct port
2. `CORS_ORIGIN` matches frontend URL
3. Frontend makes requests to correct API URL

### Port Already in Use

If port 3000 is already in use:

```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

Or change `PORT` in .env to another port (e.g., 3001).

## Performance Considerations

- Maximum file size: 50MB (configurable in `MAX_FILE_SIZE`)
- Maximum concurrent uploads: Limited by Node.js memory
- File storage: Consider using cloud storage (AWS S3, etc.) for production

## Future Enhancements

- Database integration (MongoDB)
- Authentication and authorization
- Advanced file management
- Email notifications
- Payment processing
- Real-time updates with WebSockets
- Image optimization and thumbnails
- Cloud storage integration

## Troubleshooting

### Server won't start

```bash
# Check if port is in use
netstat -ano | findstr :3000

# Check Node.js version
node --version

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CORS errors

1. Check `CORS_ORIGIN` in .env
2. Ensure frontend URL matches
3. Restart server after config changes

### File upload fails

1. Check file type is allowed
2. Check file size < 50MB
3. Check disk space
4. Check permissions on uploads folder

### Port conflict

Change `PORT` in .env or:
```bash
PORT=3001 npm run server:dev
```

## Support

For issues:
1. Check error message in console
2. Review .env configuration
3. Check file permissions
4. Verify frontend/server URLs match

## License

Same as main RestaurantHub project

---

**Version**: 1.0.0  
**Status**: Ready for development

Happy coding! 🚀

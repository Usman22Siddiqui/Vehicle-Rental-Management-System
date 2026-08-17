---
tags: [backend, admin, manager]
---
# File Upload

Vehicle image upload using Multer with validation.

## Configuration

- **Storage**: Disk storage (local dev), S3/Cloudinary swap path documented
- **MIME Types**: `image/jpeg`, `image/png` only
- **Size Limit**: 5MB maximum
- **Filename**: `vehicle-{timestamp}-{random}.{ext}`

## S3/Cloudinary Upgrade Path

Replace Multer disk storage with:
```js
const multerS3 = require('multer-s3');
const s3 = new AWS.S3({ ... });
const storage = multerS3({ s3, bucket: 'vehicle-images', ... });
```

## Related Entities

- [[Vehicle]] — imageUrl field

## Related API

- [[vehicle-routes]] — `POST /api/vehicles/:id/image`

## Related Diagrams

- [[01-system-architecture]]

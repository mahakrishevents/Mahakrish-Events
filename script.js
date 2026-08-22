async function loadUploadedImages() {

    if (!supabaseClient) {
        console.log("Supabase not ready");
        return;
    }

    const categories = [
        {
            folder: "thoranam",
            service: "Thoranam"
        },
        {
            folder: "sandadi",
            service: "Sandadi"
        },
        {
            folder: "sambaram",
            service: "Sambaram"
        },
        {
            folder: "sannaayi",
            service: "Sannaayi"
        }
    ];

    for (const category of categories) {

        const service = serviceData[category.service];

        if (!service) {
            continue;
        }

        try {

            const result = await supabaseClient
                .storage
                .from("event-images")
                .list(category.folder, {
                    limit: 100,
                    sortBy: {
                        column: "created_at",
                        order: "asc"
                    }
                });

            if (result.error) {
                console.error(
                    "Could not load " +
                    category.folder +
                    ":",
                    result.error
                );
                continue;
            }

            const files = result.data || [];

            console.log(
                category.folder +
                " images found:",
                files.length
            );

            files.forEach(function(file) {

                if (
                    !file.name ||
                    file.name === ".emptyFolderPlaceholder"
                ) {
                    return;
                }

                const path =
                    category.folder +
                    "/" +
                    file.name;

                const publicUrl =
                    supabaseClient
                        .storage
                        .from("event-images")
                        .getPublicUrl(path)
                        .data
                        .publicUrl;

                if (
                    publicUrl &&
                    !service.images.includes(publicUrl)
                ) {
                    service.images.push(publicUrl);
                }

            });

        } catch (error) {

            console.error(
                "Could not load " +
                category.folder +
                ":",
                error
            );
        }
    }

    if (currentService) {
        currentImageIndex = 0;
        updatePopupImage();
    }

    console.log(
        "Supabase images loaded successfully."
    );
}

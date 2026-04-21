import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";
import { getPosts } from "../../services/api";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function Index() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      getAllPosts();
    }, [])
  );

  const getAllPosts = async () => {
    try {
      setLoading(true);

      const apiRes = await getPosts();
      const apiPosts: Post[] = apiRes.status === 200 ? apiRes.data : [];

      const localPostsString = await AsyncStorage.getItem("local_posts");
      const localPosts: Post[] = localPostsString
        ? JSON.parse(localPostsString)
        : [];

      setPosts([...localPosts, ...apiPosts]);
    } catch (err) {
      console.log("API ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "white",
        }}
      >
        <Text style={{ color: "black" }}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 10, paddingTop: 20 }}
      >
        <Pressable
          style={{
            padding: 12,
            backgroundColor: "#007AFF",
            borderRadius: 8,
            marginBottom: 15,
            marginTop: 10,
          }}
          onPress={() => router.push("/addPost")}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Add New Post
          </Text>
        </Pressable>

        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{
              padding: 10,
              borderWidth: 1,
              borderColor: "#ccc",
              marginBottom: 10,
              borderRadius: 8,
              backgroundColor: "#f5f5f5",
            }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: String(post.id),
                  userId: String(post.userId),
                },
              })
            }
          >
            <Text style={{ color: "black", fontWeight: "bold" }}>
              Post Number: {post.id}
            </Text>
            <Text style={{ color: "black", marginTop: 4 }}>
              Title: {post.title}
            </Text>
            <Text style={{ color: "black", marginTop: 4 }}>
              Body: {post.body}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
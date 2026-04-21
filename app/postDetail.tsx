import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import {
    getCommentsByPostId,
    getPostDetail,
    getUserDetail,
} from "../services/api";

type Params = {
  id?: string;
  userId?: string;
};

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

type User = {
  id: number;
  name: string;
  email: string;
};

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<Params>();

  const [user, setUser] = useState<User | null>(null);
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && userId) {
      getDetailData();
    }
  }, [id, userId]);

  const getDetailData = async () => {
    try {
      const postRes = await getPostDetail(Number(id));
      const userRes = await getUserDetail(Number(userId));
      const commentRes = await getCommentsByPostId(Number(id));

      if (postRes.status === 200) {
        setPost(postRes.data);
      }

      if (userRes.status === 200) {
        setUser(userRes.data);
      }

      if (commentRes.status === 200) {
        setComments(commentRes.data);
      }
    } catch (error) {
      console.log("DETAIL ERROR:", error);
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
        <Text style={{ color: "black", fontSize: 18 }}>Loading detail...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "white" }}
      contentContainerStyle={{ padding: 20 }}
    >
      <Text
        style={{
          textAlign: "center",
          fontWeight: "bold",
          fontSize: 20,
          color: "black",
          marginBottom: 10,
        }}
      >
        {post?.title}
      </Text>

      <Text
        style={{
          textAlign: "center",
          color: "black",
          marginBottom: 20,
        }}
      >
        {post?.body}
      </Text>

      <Text
        style={{
          color: "black",
          fontWeight: "bold",
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        Post Created by
      </Text>

      <Text style={{ color: "black" }}>Name: Parsaulian Mian Sinaga</Text>
      <Text style={{ color: "black", marginBottom: 20 }}>
        Email: parsaulian.mian@student.umn.ac.id
      </Text>

      <Text
        style={{
          color: "black",
          fontWeight: "bold",
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        Comments
      </Text>

      {comments.map((comment) => (
        <View
          key={comment.id}
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 10,
            marginBottom: 10,
            backgroundColor: "#f5f5f5",
          }}
        >
          <Text style={{ color: "black", fontWeight: "bold" }}>
            {comment.name}
          </Text>
          <Text style={{ color: "gray", marginBottom: 5 }}>
            {comment.email}
          </Text>
          <Text style={{ color: "black" }}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}